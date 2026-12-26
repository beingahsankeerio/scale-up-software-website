/* Sample call player. Recordings live in /audio/. To use a real recording of your own
   agent, replace the MP3 and update its lines and times below. */
(function () {
  var CALLS = {"dental": {"label": "Dental clinic", "who": "BrightSmile Dental", "out": "Check-up booked for Thursday at 9:40am. Confirmation sent by text.", "dur": 33.7, "lines": [{"who": "a", "t": 1.6, "text": "Good afternoon, BrightSmile Dental. You're speaking with our virtual assistant. How can I help you today?"}, {"who": "c", "t": 7.74, "text": "Hi, I need to book a check-up. Thursday morning, if you've got anything?"}, {"who": "a", "t": 12.19, "text": "Of course. On Thursday I have 9:40 or 11:15 with Dr Patel. Which suits you better?"}, {"who": "c", "t": 18.21, "text": "9:40 please. It's under the name Priya Shah."}, {"who": "a", "t": 21.66, "text": "You're booked in, Priya. Thursday at 9:40 for a check-up with Dr Patel. I've texted a confirmation to this number, with a reminder the day before. Anything else?"}, {"who": "c", "t": 31.47, "text": "That's everything, thanks!"}], "peaks": [85, 79, 33, 81, 71, 62, 71, 28, 49, 71, 73, 44, 8, 68, 54, 27, 67, 69, 40, 52, 36, 87, 37, 59, 15, 8, 73, 62, 94, 68, 46, 85, 39, 48, 42, 25, 56, 44, 9, 96, 43, 44, 69, 48, 50, 8, 83, 68, 36, 100, 73, 50, 53, 51, 41, 17, 46, 53, 70, 52, 55, 77, 55, 44, 51, 51, 8, 53, 72, 59, 9, 8]}, "restaurant": {"label": "Restaurant", "who": "Olive and Vine", "out": "Table for four booked for Friday at 7:30pm, window seat requested.", "dur": 33.1, "lines": [{"who": "a", "t": 1.6, "text": "Good evening, Olive and Vine. This is the virtual assistant. How can I help?"}, {"who": "c", "t": 7.09, "text": "Can I book a table for four this Friday evening?"}, {"who": "a", "t": 10.14, "text": "Certainly. On Friday we have 6:15 or 7:30 available. Do you have a preference?"}, {"who": "c", "t": 16.44, "text": "7:30. And could we get a window seat, if possible?"}, {"who": "a", "t": 20.15, "text": "Done. A table for four on Friday at 7:30, with a window seat requested. I've sent a text confirmation. If your plans change, just reply to that text and I'll update the booking."}], "peaks": [92, 83, 40, 65, 80, 63, 75, 38, 76, 79, 72, 39, 69, 74, 8, 72, 65, 32, 86, 59, 13, 8, 82, 63, 77, 78, 47, 75, 58, 73, 78, 22, 90, 55, 23, 8, 100, 35, 45, 89, 46, 43, 27, 51, 66, 87, 73, 69, 62, 75, 44, 100, 67, 61, 26, 49, 63, 49, 84, 38, 70, 74, 74, 39, 68, 79, 58, 18, 80, 66, 41, 8]}, "estate": {"label": "Estate agent", "who": "Bridge Street Homes", "out": "Viewing booked for Saturday at 11am, with the buyer and property logged.", "dur": 36.5, "lines": [{"who": "a", "t": 1.6, "text": "Hello, you're through to Bridge Street Homes. I'm the virtual assistant. How can I help you?"}, {"who": "c", "t": 7.03, "text": "I'm calling about the three-bed on Maple Road. Is it still available?"}, {"who": "a", "t": 11.91, "text": "Yes, the Maple Road property is still available. Would you like to arrange a viewing?"}, {"who": "c", "t": 16.91, "text": "Yes please. Saturday morning, if you can."}, {"who": "a", "t": 20.07, "text": "I can do Saturday at 11. Can I take your name, and is this the best number for the confirmation?"}, {"who": "c", "t": 25.98, "text": "Tom Weaver, and yes, this number's fine."}, {"who": "a", "t": 29.14, "text": "All set, Tom. You'll get a text now with the address, and Saturday at 11 is confirmed. Our negotiator will meet you there."}], "peaks": [75, 75, 8, 82, 57, 57, 38, 27, 93, 45, 16, 66, 35, 15, 81, 33, 30, 49, 36, 8, 27, 63, 8, 56, 77, 58, 41, 58, 16, 65, 61, 67, 13, 40, 31, 51, 65, 18, 12, 42, 73, 38, 36, 51, 57, 60, 70, 82, 48, 50, 11, 68, 22, 60, 25, 29, 8, 68, 51, 29, 51, 62, 48, 51, 62, 40, 40, 57, 100, 60, 26, 8]}};
  function clock(s) { s = Math.floor(s || 0); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  document.querySelectorAll("[data-player]").forEach(function (box) {
    var $ = function (q) { return box.querySelector(q); };
    var audio = $("audio"), play = $(".call-play"), bars = $(".bars"), seek = $("input[type=range]"), line = $(".call-line"), time = $("[data-time]"), who = $("[data-who]"), list = $("details ol"), key, C;
    audio.controls = false; audio.hidden = true; $(".call-ui").hidden = false;
    function name(l) { return l.who === "a" ? "AI receptionist" : "Caller"; }
    function draw() {
      var t = audio.currentTime || 0, p = t / C.dur, now = null;
      C.lines.forEach(function (l) { if (t >= l.t - 0.05) now = l; });
      Array.prototype.forEach.call(bars.children, function (b, i) { b.className = i / C.peaks.length < p ? "done" : ""; });
      if (document.activeElement !== seek || !audio.paused) seek.value = t;
      seek.setAttribute("aria-valuetext", clock(t) + " of " + clock(C.dur));
      time.textContent = clock(t) + " / " + clock(C.dur);
      var b = document.createElement("b"), s = document.createElement("span");
      if (audio.ended) { b.textContent = "Result"; s.textContent = C.out; }
      else if (now && t > 0) { b.textContent = name(now); s.textContent = now.text; }
      else { b.textContent = "Press play"; s.textContent = "Listen to the call and follow the words here."; }
      if (line.textContent === b.textContent + s.textContent) return; // same words: leave them on screen
      line.className = "call-line" + (now && now.who === "a" ? " a" : "");
      line.innerHTML = ""; line.appendChild(b); line.appendChild(s);
    }
    function load(k) {
      key = k; C = CALLS[k]; audio.pause(); audio.src = box.dataset.player + "call-" + k + ".mp3"; who.textContent = C.who; seek.max = C.dur; bars.innerHTML = "";
      C.peaks.forEach(function (h) { var i = document.createElement("i"); i.style.height = h + "%"; bars.appendChild(i); });
      list.innerHTML = ""; C.lines.forEach(function (l) { var li = document.createElement("li"), b = document.createElement("b"); b.textContent = name(l) + ": "; li.appendChild(b); li.appendChild(document.createTextNode(l.text)); list.appendChild(li); });
      box.querySelectorAll(".call-tabs button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.call === k); });
      draw();
    }
    play.addEventListener("click", function () { if (audio.paused) { var p = audio.play(); if (p) p.catch(function () { line.textContent = "The recording could not play. Read the full call below."; }); } else audio.pause(); });
    ["play", "pause", "ended"].forEach(function (e) { audio.addEventListener(e, function () { var on = !audio.paused; box.classList.toggle("on", on); play.setAttribute("aria-label", on ? "Pause the call" : "Play the call"); draw(); }); });
    audio.addEventListener("timeupdate", draw);
    seek.addEventListener("input", function () { audio.currentTime = +seek.value; draw(); });
    box.querySelectorAll(".call-tabs button").forEach(function (b) { b.addEventListener("click", function () { var on = !audio.paused; load(b.dataset.call); if (on) play.click(); }); });
    load("dental");
  });
})();
