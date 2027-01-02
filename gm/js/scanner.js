// The camera window: reads QR codes with the laptop's camera until it is closed. It knows nothing about characters;
// encounter.js says what a code means. The reading itself is jsQR 1.4.0 (../lib/jsQR.js, Apache License 2.0,
// lib/jsQR-LICENSE.txt), because Chrome and Edge on Windows can not read QR codes by themselves. It is a large file, so it
// is loaded when the window first opens. Pictures are read on this laptop and never kept or sent.
//   Scanner.open({ title, hint, onCode(text) })   onCode returns { text, kind } to show, or null to ignore the code
(function () {
  const { h, fill } = UI;
  const PAUSE = 90;          // ms between looks, so the page stays quick
  const SAME_AGAIN = 2500;   // ms a code must be out of sight before it counts as shown again
  const CAMERA_KEY = 'gm-camera';   // the camera picked last time

  const PROBLEMS = {
    NotAllowedError: 'The browser was not allowed to use the camera. Click the camera or lock icon beside the address, allow the camera, then try again.',
    NotFoundError: 'No camera was found on this computer.',
    NotReadableError: 'The camera is busy. Close other programs that use it (Zoom, Teams, Camera), then try again.'
  };
  const problem = e => PROBLEMS[e && e.name] || 'The camera could not be started.';

  // Looks for a code in the picture, taking turns between three looks: the whole picture made smaller (a phone held
  // close; also evens out the stripes a camera sees on a screen), its middle at full sharpness (a phone held further
  // away), and its middle softened (a dark room, where the picture is grainy).
  const canvas = document.createElement('canvas');
  let reader = null;
  // A script element works from a double-clicked file too. After a failure the next try loads it again.
  const loadReader = () => reader ??= new Promise((ok, no) => {
    const s = h('script', { src: 'lib/jsQR.js', onload: ok, onerror: () => { reader = null; s.remove(); no(new Error('jsQR')); } });
    document.head.append(s);
  });
  function look(video, turn) {
    const W = video.videoWidth, H = video.videoHeight;
    if (!W || !H) return null;
    const side = Math.min(W, H), whole = turn % 3 === 0, scale = whole ? Math.min(1, 640 / W) : Math.min(1, 720 / side);
    const [sx, sy, sw, sh] = whole ? [0, 0, W, H] : [(W - side) / 2, (H - side) / 2, side, side];
    canvas.width = Math.round(sw * scale); canvas.height = Math.round(sh * scale);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.filter = turn % 3 === 2 ? 'blur(1.5px)' : 'none';
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const found = jsQR(img.data, img.width, img.height, { inversionAttempts: 'dontInvert' });
    return found && found.data ? found.data : null;
  }

  function open({ title, hint, onCode }) {
    let stream = null, timer = null, turn = 0, seen = '', seenAt = 0, asked = 0;
    const video = h('video', { playsinline: true, 'aria-label': 'What the camera sees' });
    video.muted = true;
    const view = h('div.scan-view', video), status = h('p.scan-status', { role: 'status' }), cameras = h('div'), log = h('ul.scan-log');
    const dialog = h('dialog.scanner', { 'aria-label': title, onclose: () => { stop(); asked++; dialog.remove(); } },
      h('div.card-head', h('h2', title), h('button.primary', { onclick: () => dialog.close() }, 'Done')),
      view, status, h('p.muted.small', hint), cameras, log);

    function stop() {
      clearTimeout(timer);
      if (stream) stream.getTracks().forEach(t => t.stop());
      stream = null;
      video.srcObject = null;
    }
    function fail(message) {
      stop();
      view.hidden = true;
      fill(status, h('span.bad', message), ' ', h('button', { onclick: () => start() }, 'Try again'));
    }

    async function start(deviceId) {
      const mine = ++asked;   // a slow answer about an earlier camera, or after closing, is dropped
      stop();
      view.hidden = false;
      fill(status, 'Starting the camera. If the browser asks, allow it.');
      try { await loadReader(); } catch (e) { return mine === asked ? fail('The code reader could not be loaded. Check the connection, then try again.') : undefined; }
      if (mine !== asked) return;
      if (!navigator.mediaDevices) return fail('This browser can not use the camera here. Open the GM tool from its web address instead.');
      if (!deviceId) try { deviceId = localStorage.getItem(CAMERA_KEY); } catch (e) { /* storage blocked */ }
      const size = { width: { ideal: 1280 }, height: { ideal: 720 } };
      let got;
      try {
        // "ideal": a remembered camera that is unplugged falls back to another one.
        got = await navigator.mediaDevices.getUserMedia({ audio: false, video: deviceId ? { ...size, deviceId: { ideal: deviceId } } : size });
      } catch (e) { return mine === asked ? fail(problem(e)) : undefined; }
      if (mine !== asked) return got.getTracks().forEach(t => t.stop());
      stream = got;
      stream.getVideoTracks()[0].addEventListener('ended', () => { if (stream === got) fail('The camera was disconnected.'); });
      video.srcObject = stream;
      try { await video.play(); } catch (e) { /* closed while starting */ }
      if (mine !== asked) return;
      fill(status, 'Looking for a code…');
      listCameras(mine);
      tick();
    }

    // A choice of camera, only when there is one to make.
    async function listCameras(mine) {
      let list = [];
      try { list = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput'); } catch (e) { /* no choice, then */ }
      if (mine !== asked || !stream) return;
      const now = stream.getVideoTracks()[0].getSettings().deviceId;
      fill(cameras, list.length > 1 ? h('label.inline', 'Camera ', h('select', { onchange: e => {
        try { localStorage.setItem(CAMERA_KEY, e.target.value); } catch (err) { /* storage blocked */ }
        start(e.target.value);
      } }, list.map((d, i) => h('option', { value: d.deviceId, selected: d.deviceId === now }, d.label || 'Camera ' + (i + 1))))) : null);
    }

    function tick() {
      if (!stream) return;
      const code = look(video, turn++);
      if (code) {
        const again = code === seen && Date.now() - seenAt < SAME_AGAIN;
        seen = code; seenAt = Date.now();
        const said = again ? null : onCode(code);
        if (said) {
          fill(status, h('span' + (said.kind ? '.' + said.kind : ''), said.text));
          if (said.kind === 'good') {
            [...log.children].filter(li => li.textContent === said.text).forEach(li => li.remove());   // shown again: one line, now on top
            log.prepend(h('li', said.text));
            view.classList.remove('hit'); void view.offsetWidth; view.classList.add('hit');   // restart the flash
          }
        }
      }
      timer = setTimeout(tick, PAUSE);
    }

    document.body.append(dialog);
    dialog.showModal();
    start();
  }

  window.Scanner = { open };
})();
