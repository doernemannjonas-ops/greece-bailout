// Anonymous milestones, counted by GoatCounter as events. No cookies, no IDs, no screen size.
// Each milestone is sent at most once per page view, and only says that it was reached.
(function () {
  "use strict";
  var page = /timeline/.test(location.pathname) ? "timeline" : "model";
  var name = page === "model" ? "Model: " : "Timeline: ";
  var done = {};
  function send(key, title) {
    if (done[key] || !window.goatcounter || !window.goatcounter.count) return;
    done[key] = true;
    window.goatcounter.count({ path: page + "-" + key, title: name + title, referrer: "", event: true });
  }

  // Time with the page open in the foreground: 30 seconds, 2 minutes, 5 minutes.
  var steps = [[30, "30s", "open for 30 seconds"], [120, "2min", "open for 2 minutes"], [300, "5min", "open for 5 minutes"]];
  var secs = 0;
  var tick = setInterval(function () {
    if (document.visibilityState !== "visible") return;
    secs++;
    while (steps.length && secs >= steps[0][0]) { var s = steps.shift(); send(s[1], s[2]); }
    if (!steps.length) clearInterval(tick);
  }, 1000);

  // First use of one of the four changes, by switch or shortcut button (which one is not recorded).
  document.addEventListener("change", function (e) {
    if (e.target.matches && e.target.matches("#sw-mix, #invest, #markups, #psi")) send("switch", "used one of the four switches");
  }, true);

  // First click on a paper (model) or a news report (timeline).
  function onClick(e) {
    if (e.type === "auxclick" && e.button !== 1) return;
    var el = e.target.closest && e.target.closest("a, button");
    if (!el) return;
    if (el.matches("#hsel button, #p-all, #p-none, #chips .chip")) send("switch", "used one of the four switches");
    else if (el.matches('a[href^="https://doi.org/"]')) send("paper", "clicked a paper");
    else if (el.matches("a.tsl")) send("news", "clicked a news report");
  }
  document.addEventListener("click", onClick, true);
  document.addEventListener("auxclick", onClick, true);
})();
