// Tide House: motion is opt-in. Content is fully visible unless this class is set.
// Loaded render-blocking in <head> so the class is on <html> before first paint.
// A failsafe removes it if the page's motion script never finishes starting.
(function () {
  var root = document.documentElement;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  root.classList.add('motion-ok');
  setTimeout(function () {
    if (!window.__tideMotionReady) root.classList.remove('motion-ok');
  }, 3000);
})();
