/* Homepage: sliding offers, reasons, business tabs and business finder */
(function () {
  var smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  document.querySelectorAll("[data-slides]").forEach(function (root) {
    var tr = root.querySelector(".track, .reasons"), n = tr.children.length, dots = root.querySelector(".dots"), cur = 0;
    function to(i) { i = Math.max(0, Math.min(n - 1, i)); tr.scrollTo({ left: tr.children[i].offsetLeft - tr.children[0].offsetLeft, behavior: smooth }); }
    if (dots) Array.prototype.forEach.call(tr.children, function (s, i) { var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Show " + s.dataset.name); b.setAttribute("aria-current", i === 0); b.addEventListener("click", function () { to(i); }); dots.appendChild(b); });
    tr.addEventListener("scroll", function () {
      var best = 1e9; Array.prototype.forEach.call(tr.children, function (s, i) { var d = Math.abs(s.offsetLeft - tr.children[0].offsetLeft - tr.scrollLeft); if (d < best) { best = d; cur = i; } });
      if (dots) Array.prototype.forEach.call(dots.children, function (b, i) { b.setAttribute("aria-current", i === cur); });
    }, { passive: true });
    var pause = root.querySelector("[data-pause]");
    if (pause) {
      var ctl = root.querySelector(".ctl"), want = smooth === "smooth", held = false, seen = true, timer;
      var sync = function () {
        clearTimeout(timer); var go = want && !held && seen && !document.hidden; ctl.classList.toggle("auto", go);
        pause.setAttribute("aria-label", want ? "Pause the sliding offers" : "Start the sliding offers"); pause.querySelector(".p1").style.display = want ? "" : "none"; pause.querySelector(".p2").style.display = want ? "none" : "";
        if (go) timer = setTimeout(function () { to(cur === n - 1 ? 0 : cur + 1); timer = setTimeout(sync, 900); }, 7000);
      };
      var quit = function () { if (want) { want = false; sync(); } };
      pause.addEventListener("click", function () { want = !want; sync(); });
      root.querySelectorAll("[data-prev],[data-next],.dots").forEach(function (b) { b.addEventListener("click", quit); });
      tr.addEventListener("touchstart", quit, { passive: true }); tr.addEventListener("wheel", function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) quit(); }, { passive: true });
      root.addEventListener("play", quit, true);
      tr.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { held = true; sync(); } }); tr.addEventListener("pointerleave", function () { held = false; sync(); });
      tr.addEventListener("focusin", function () { held = true; sync(); }); tr.addEventListener("focusout", function () { held = false; sync(); });
      document.addEventListener("visibilitychange", sync);
      if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; sync(); }, { threshold: 0.4 }).observe(tr);
      sync();
    }
    root.querySelector("[data-prev]").addEventListener("click", function () { to(dots && cur === 0 ? n - 1 : cur - 1); });
    root.querySelector("[data-next]").addEventListener("click", function () { var end = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4; to(end ? 0 : cur + 1); });
  });
  var t = Array.prototype.slice.call(document.querySelectorAll("#industries [role=tab]"));
  function pick(i, focus) { t.forEach(function (b, n) { var on = n === i; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; document.getElementById("p" + n).hidden = !on; if (on && focus) b.focus(); }); }
  t.forEach(function (b, i) {
    b.addEventListener("click", function () { pick(i); });
    b.addEventListener("keydown", function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick((i + d + t.length) % t.length, true); } });
  });
  document.querySelectorAll(".menu a").forEach(function (a) { a.addEventListener("click", function () { a.closest("details").open = false; }); });
  var f = document.getElementById("finder"), G = [["Accountants", "/blog/ai-receptionist-accountants.html"], ["Aesthetics Clinics", "/blog/ai-receptionist-aesthetics-clinics.html"], ["Car Dealerships", "/blog/ai-receptionist-car-dealerships.html"], ["Care Homes", "/blog/ai-receptionist-care-homes.html"], ["Chiropractors", "/blog/ai-receptionist-chiropractic-clinics.html"], ["Cleaning Companies", "/blog/ai-receptionist-cleaning-companies.html"], ["Dental Clinics", "/blog/ai-receptionist-dental-clinics.html"], ["Driving Schools", "/blog/ai-receptionist-driving-schools.html"], ["Funeral Directors", "/blog/ai-receptionist-funeral-directors.html"], ["Gyms", "/blog/ai-receptionist-gyms-fitness.html"], ["Salons", "/blog/ai-receptionist-hair-beauty-salons.html"], ["Hotels", "/blog/ai-receptionist-hotels-guesthouses.html"], ["Insurance Brokers", "/blog/ai-receptionist-insurance-brokers.html"], ["Locksmiths", "/blog/ai-receptionist-locksmiths.html"], ["Mortgage Brokers", "/blog/ai-receptionist-mortgage-brokers.html"], ["Garages", "/blog/ai-receptionist-mot-garages.html"], ["Nurseries", "/blog/ai-receptionist-nurseries.html"], ["Opticians", "/blog/ai-receptionist-opticians.html"], ["Pharmacies", "/blog/ai-receptionist-pharmacies.html"], ["Physio Clinics", "/blog/ai-receptionist-physiotherapy-clinics.html"], ["Property Managers", "/blog/ai-receptionist-property-management.html"], ["Recruiters", "/blog/ai-receptionist-recruitment-agencies.html"], ["Removals Companies", "/blog/ai-receptionist-removals-companies.html"], ["Restaurants", "/blog/ai-receptionist-restaurants.html"], ["Retail Shops", "/blog/ai-receptionist-retail-shops.html"], ["Self Storage", "/blog/ai-receptionist-self-storage.html"], ["Solicitors", "/blog/ai-receptionist-solicitors-law-firms.html"], ["Taxi Companies", "/blog/ai-receptionist-taxi-companies.html"], ["Tradespeople", "/blog/ai-receptionist-tradespeople.html"], ["Travel Agents", "/blog/ai-receptionist-travel-agents.html"], ["Tutoring Centres", "/blog/ai-receptionist-tutoring-centres.html"], ["Vet Practices", "/blog/ai-receptionist-vet-practices.html"], ["Wedding Venues", "/blog/ai-receptionist-wedding-venues.html"], ["Schools", "/blog/ai-voice-agent-schools.html"], ["Estate Agents", "/blog/ai-voice-agents-estate-agents.html"], ["Dentist", "/blog/ai-receptionist-dental-clinics.html"], ["Barber", "/blog/ai-receptionist-hair-beauty-salons.html"], ["Beauty salon", "/blog/ai-receptionist-hair-beauty-salons.html"], ["Law firm", "/blog/ai-receptionist-solicitors-law-firms.html"], ["Plumber", "/blog/ai-receptionist-tradespeople.html"], ["Electrician", "/blog/ai-receptionist-tradespeople.html"], ["Builder", "/blog/ai-receptionist-tradespeople.html"], ["Vet", "/blog/ai-receptionist-vet-practices.html"], ["Cafe", "/blog/ai-receptionist-restaurants.html"], ["Guest house", "/blog/ai-receptionist-hotels-guesthouses.html"], ["Fitness studio", "/blog/ai-receptionist-gyms-fitness.html"], ["MOT garage", "/blog/ai-receptionist-mot-garages.html"], ["Letting agent", "/blog/ai-receptionist-property-management.html"]];
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = f.elements.biz.value.trim().toLowerCase(), msg = document.getElementById("finderMsg"), hit = null;
    if (!q) { msg.textContent = "Type your business, such as dental clinic or garage."; f.elements.biz.focus(); return; }
    var stem = function (w) { return w.replace(/(ies|y)$/, "i").replace(/s$/, ""); }, qs = q.split(/[^a-z]+/).filter(function (w) { return w.length > 2; }).map(stem), top = 0;
    G.forEach(function (g) { var ws = g[0].toLowerCase().split(/[^a-z]+/).map(stem), s = g[0].toLowerCase() === q ? 99 : qs.filter(function (w) { return ws.indexOf(w) > -1; }).length; if (s > top) { top = s; hit = g; } });
    if (hit) location.href = hit[1];
    else { msg.textContent = "We don't have a guide for that yet, but we can still build a demo for you. Fill in the form below."; document.getElementById("book-demo").scrollIntoView({ behavior: smooth }); }
  });
})();
