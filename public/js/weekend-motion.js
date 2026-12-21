// Weekend Home: motion is opt-in. Content is fully visible unless this class is set.
// Loaded render-blocking in <head> so the classes are on <html> before first paint.
// A failsafe removes it if the page's motion script never finishes starting.
(function () {
  var root = document.documentElement;
  // Lets scripted parts take their final size at once. Dropped after 3 s, so a part that never started lists everything.
  root.classList.add('wh-js');
  setTimeout(function () { root.classList.remove('wh-js'); }, 3000);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  root.classList.add('motion-ok');
  setTimeout(function () {
    if (!window.__weekendMotionReady) root.classList.remove('motion-ok');
  }, 3000);
})();
