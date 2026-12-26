/* Animations. Without this file, or with motion turned off, every page simply shows everything. */
(function () {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var groups = [".shops a", ".figs > div", ".diary li", ".tile", ".ring-us", ".plan", ".steps-list li", ".step", ".reasons > div", ".cmp", ".calc-controls, .calc-result", ".post-card", ".service", ".industry", ".addon", ".about-facts", ".contact-card"];
  var show = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); show.unobserve(e.target); } }); }, { threshold: 0.12 });
  groups.forEach(function (g) {
    document.querySelectorAll(g).forEach(function (el) {
      if (el.getBoundingClientRect().top < innerHeight || el.closest(".reasons") && el.offsetLeft > innerWidth) return;
      var i = Array.prototype.indexOf.call(el.parentNode.children, el), step = el.closest(".diary") ? 0.45 : 0.1;
      el.style.setProperty("--d", (g === ".shops a" ? i % 4 : Math.min(i, 5)) * step + "s"); el.classList.add("wait"); show.observe(el);
    });
  });
  // Chats: messages arrive one at a time, with typing dots before each reply.
  var chat = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var box = e.target, ps = Array.prototype.slice.call(box.querySelectorAll(":scope > p")), i = 0; chat.unobserve(box);
      (function next() {
        if (i >= ps.length) return; var p = ps[i++];
        if (p.classList.contains("me")) { setTimeout(function () { p.classList.add("shown"); next(); }, i === 1 ? 250 : 800); return; }
        setTimeout(function () {
          var t = document.createElement("div"); t.className = "typing"; t.setAttribute("aria-hidden", "true"); t.innerHTML = "<i></i><i></i><i></i>"; t.style.top = p.offsetTop + "px"; t.style.left = p.offsetLeft + "px"; box.appendChild(t);
          setTimeout(function () { t.remove(); p.classList.add("shown"); next(); }, 900);
        }, 350);
      })();
    });
  }, { threshold: 0.5 });
  document.querySelectorAll(".mock-body").forEach(function (b) { b.classList.add("chat-run"); chat.observe(b); });
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var n = +el.textContent, o = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; o.disconnect(); var t0 = performance.now(); (function f(t) { var k = Math.min(1, Math.max(0, (t - t0) / 1000)); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0); }, { threshold: 0.6 }); o.observe(el);
  });
  // Missed-call figure counts up the first time it is seen.
  var fig = document.getElementById("lossMonth");
  if (fig) { var once = new IntersectionObserver(function (es) {
    if (!es[0].isIntersecting) return; once.disconnect();
    var end = fig.textContent, n = +end.replace(/\D/g, ""), t0 = performance.now();
    (function f(t) { var k = Math.min(1, Math.max(0, (t - t0) / 1100)), v = "£" + Math.round(n * (1 - Math.pow(1 - k, 3))).toLocaleString("en-GB"); if (stop) return; fig.textContent = k < 1 ? v : end; if (k < 1) requestAnimationFrame(f); })(t0);
  }, { threshold: 0.6 }), stop = false; once.observe(fig); document.querySelectorAll("#calculator input").forEach(function (i) { i.addEventListener("input", function () { stop = true; }, true); }); }
})();
