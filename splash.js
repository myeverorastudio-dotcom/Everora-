/**
 * EVERORA startup screen
 * Fills the loading bar, then hands over to the placeholder landing screen.
 *
 * The bar is timed so the intro can play in full. It pauses near the end
 * if the page's own files have not finished loading yet.
 */
(() => {
  "use strict";

  const CONFIG = {
    duration: 3800,      // minimum time on screen, in milliseconds
    maxWait: 8000,       // never keep anyone waiting longer than this
    holdAt: 0.9,         // where the bar waits if the page is still loading
    finishPause: 350,    // short pause on a full bar
    messages: [
      { from: 0,    text: "Setting the mood" },
      { from: 0.4,  text: "Opening the doors" },
      { from: 0.75, text: "Almost there" },
      { from: 1,    text: "Welcome" },
    ],
  };

  const splash  = document.getElementById("splash");
  const landing = document.getElementById("landing");
  const bar     = document.getElementById("progress");
  const fill    = document.getElementById("progress-fill");
  const status  = document.getElementById("status");

  let pageLoaded = document.readyState === "complete";
  window.addEventListener("load", () => { pageLoaded = true; }, { once: true });

  let startTime = null;

  const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  function render(progress) {
    fill.style.transform = `translateX(${(progress - 1) * 100}%)`;
    bar.setAttribute("aria-valuenow", String(Math.round(progress * 100)));

    const message = CONFIG.messages.filter((m) => progress >= m.from).pop();
    if (status.textContent !== message.text) status.textContent = message.text;
  }

  function showLanding() {
    document.body.classList.add("is-ready");
    splash.setAttribute("aria-hidden", "true");
    landing.removeAttribute("aria-hidden");
    landing.focus({ preventScroll: true });

    // Remove the splash after its fade so its animations stop running.
    // The wordmark letters are reused by the landing screen, so the
    // splash stays in the page and is only taken out of view.
    const exitTime = parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--exit-time")
    ) || 900;
    window.setTimeout(() => splash.classList.add("is-done"), exitTime + 100);
  }

  function tick(now) {
    if (startTime === null) startTime = now;
    const elapsed = now - startTime;
    let progress = easeInOut(Math.min(elapsed / CONFIG.duration, 1));

    if (!pageLoaded && elapsed < CONFIG.maxWait) {
      progress = Math.min(progress, CONFIG.holdAt);
    }

    render(progress);

    if (progress < 1) {
      window.requestAnimationFrame(tick);
    } else {
      window.setTimeout(showLanding, CONFIG.finishPause);
    }
  }

  window.requestAnimationFrame(tick);
})();
