// Small helpers shared by every screen. Building elements and toasts are ../shared/elements.js.
(function () {
  const { h, fill, toast } = PrimordiumElements;
  const fmt = (n, places = 0) => (Math.round(n * 10 ** places) / 10 ** places).toLocaleString();

  function timeAgo(iso) {
    if (!iso) return 'never';
    const mins = Math.round((Date.now() - new Date(iso)) / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return mins + ' min ago';
    const hrs = Math.round(mins / 60);
    if (hrs < 48) return hrs + ' hr ago';
    return Math.round(hrs / 24) + ' days ago';
  }

  window.UI = { h, fill, toast, fmt, timeAgo };
})();
