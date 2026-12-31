
(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- marquee: duplicate for seamless loop ---------- */
  var track = document.getElementById("marqueeTrack");
  track.innerHTML += track.innerHTML;

  /* ---------- hero assembly ---------- */
  var hero    = document.getElementById("home");
  var poster  = document.getElementById("poster");
  var pieces  = Array.prototype.slice.call(poster.querySelectorAll(".piece"));
  var title   = document.getElementById("posterTitle");
  var badge   = document.getElementById("posterBadge");
  var fill    = document.getElementById("fill");
  var pct     = document.getElementById("pct");
  var status  = document.getElementById("status");
  var line1   = document.getElementById("line1");
  var line2   = document.getElementById("line2");

  /* deterministic scatter so the composition looks designed, not random */
  function seeded(i, salt){
    var x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
    return x - Math.floor(x);
  }
  var scatter = pieces.map(function(_, i){
    var col = i % 6, row = Math.floor(i / 6);
    /* exploded pile centred on the poster: mostly jitter, slight outward bias */
    var dx = (seeded(i,1) - 0.5) * 0.46 + (col - 2.5) * 0.04;
    var dy = (seeded(i,2) - 0.5) * 0.56 + (row - 1.5) * 0.06;
    return {
      dx: dx,                                   /* fraction of poster width  */
      dy: dy,                                   /* fraction of poster height */
      rot: (seeded(i,3) - 0.5) * 72,            /* degrees */
      scale: 0.82 + seeded(i,4) * 0.3,
      start: seeded(i,5) * 0.42,                /* staggered arrival window */
      dur: 0.42 + seeded(i,6) * 0.16
    };
  });

  function clamp(v){ return Math.min(1, Math.max(0, v)); }
  function easeOutBack(t){
    var c = 1.45, u = t - 1;
    return 1 + (c + 1) * u * u * u + c * u * u;
  }

  var lastP = -1;
  function render(p){
    if (Math.abs(p - lastP) < 0.0004) return;
    lastP = p;
    var w = poster.clientWidth, h = poster.clientHeight;
    pieces.forEach(function(el, i){
      var s = scatter[i];
      var local = clamp((p - s.start) / s.dur);
      var e = easeOutBack(local);
      var remain = 1 - e;
      var x = s.dx * w * remain;
      var y = s.dy * h * remain;
      var r = s.rot * remain;
      var sc = 1 + (s.scale - 1) * remain;
      el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + r.toFixed(2) + "deg) scale(" + sc.toFixed(3) + ")";
      el.style.zIndex = local < 1 ? 2 : 1;
      var sh = Math.round(14 * Math.abs(remain));
      el.style.boxShadow = sh > 0 ? (sh/2) + "px " + sh + "px " + (sh*2) + "px rgba(0,0,0,.55), 0 0 " + (sh*2) + "px rgba(110,140,255,.35), inset 0 1px 0 rgba(255,255,255,.55)" : ""; /* fall back to glass CSS shadow when assembled */
    });

    /* headline lines converge as pieces assemble */
    var spread = (1 - clamp(p / 0.85)) * Math.min(18, window.innerWidth * 0.035);
    line1.style.transform = "translateX(" + (-spread) + "px)";
    line2.style.transform = "translateX(" + spread + "px)";

    /* poster title + badge land at the end */
    var tp = clamp((p - 0.82) / 0.18);
    title.style.opacity = tp;
    title.style.transform = "scale(" + (1.22 - 0.22 * easeOutBack(tp)) + ")";
    title.style.letterSpacing = (0.14 - 0.12 * tp) + "em";
    badge.style.opacity = tp;
    badge.style.transform = "translateY(" + (8 * (1 - tp)) + "px)";

    var pctVal = Math.round(p * 100);
    pct.textContent = pctVal + "%";
    fill.style.width = pctVal + "%";
    status.textContent = p >= 0.995 ? "One picture ✓" : (p <= 0.005 ? "Scattered" : "Assembling…");
  }

  function heroProgress(){
    var rect = hero.getBoundingClientRect();
    var total = hero.offsetHeight - window.innerHeight;
    if (total <= 0) return 1;
    return clamp(-rect.top / total);
  }

  if (reduced){
    render(1);
  } else {
    var ticking = false;
    function onScroll(){
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function(){
        render(heroProgress());
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function(){ lastP = -1; onScroll(); });
    render(heroProgress());
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".rv");
  if (reduced || !("IntersectionObserver" in window)){
    revealEls.forEach(function(el){ el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function(el, i){
      el.style.transitionDelay = ((i % 4) * 70) + "ms";
      io.observe(el);
    });
  }

  /* ---------- gallery shuffle ---------- */
  var frames = Array.prototype.slice.call(document.querySelectorAll(".frame"));
  var skins = ["f-blue","f-yellow","f-paper","f-red","f-pink","f-stripes","f-mint","f-black"];
  document.getElementById("shuffleBtn").addEventListener("click", function(){
    var shuffled = skins.slice();
    for (var i = shuffled.length - 1; i > 0; i--){
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = tmp;
    }
    frames.forEach(function(f, i){
      skins.forEach(function(s){ f.classList.remove(s); });
      f.classList.add(shuffled[i]);
      f.style.transform = "rotate(" + ((Math.random() - 0.5) * 5) + "deg)";
      setTimeout(function(){ f.style.transform = ""; }, 380);
    });
  });

  /* ---------- add to calendar (.ics download) ---------- */
  document.getElementById("icsBtn").addEventListener("click", function(){
    var ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//PIECE Exhibition Demo//EN",
      "BEGIN:VEVENT",
      "UID:piece-exhibition-20270215@demo",
      "DTSTAMP:20261227T000000Z",
      "DTSTART;VALUE=DATE:20270215",
      "DTEND;VALUE=DATE:20270216",
      "SUMMARY:PIECE — School Exhibition",
      "LOCATION:6F Classroom\\, Yokohama Medical & IT Vocational School\\, Kannai\\, Yokohama",
      "DESCRIPTION:Different pieces\\, one picture. Web Design & Programming student exhibition.",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    var blob = new Blob([ics], { type: "text/calendar" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "piece-exhibition-2027-02-15.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function(){ URL.revokeObjectURL(url); }, 2000);
  });

  /* ============================================================
     INTERACTION LAYER — everything is connected
     ============================================================ */
  var PALETTE = ["#00d4ff","#2e6bff","#8b5cff","#ff4fd8","#ff5a1f","#c8ff2e","#2effa8","#e8f1ff"];
  /* unslop: no cursor trail, magnetic buttons or 3D tilt — motion stays explanatory */
  var finePointer = false;

  /* ---------- toast ---------- */
  var toastEl = document.getElementById("toast"), toastTimer = null;
  function toast(html){
    toastEl.innerHTML = html;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove("show"); }, 2600);
  }

  /* ---------- piece burst particles ---------- */
  function burst(x, y, n, power){
    if (reduced) return;
    n = n || 14; power = power || 90;
    for (var i = 0; i < n; i++){
      var s = document.createElement("span");
      s.className = "particle";
      var size = 6 + Math.random() * 9;
      s.style.width = size + "px";
      s.style.height = size + "px";
      s.style.left = (x - size / 2) + "px";
      s.style.top = (y - size / 2) + "px";
      s.style.background = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      if (Math.random() < 0.35) s.style.borderRadius = "50%";
      document.body.appendChild(s);
      var ang = Math.random() * Math.PI * 2;
      var dist = power * (0.35 + Math.random() * 0.85);
      var dx = Math.cos(ang) * dist;
      var dy = Math.sin(ang) * dist - power * 0.35;
      var anim = s.animate([
        { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
        { transform: "translate(" + dx + "px," + (dy + power * 0.9) + "px) rotate(" + ((Math.random() - 0.5) * 540) + "deg)", opacity: 0 }
      ], { duration: 650 + Math.random() * 450, easing: "cubic-bezier(.17,.84,.44,1)" });
      (function(el, a){ a.onfinish = function(){ el.remove(); }; })(s, anim);
    }
  }
  function burstAt(el, n, power){
    var r = el.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, n, power);
  }

  /* ---------- tiny synth: every piece is a note ---------- */
  var actx = null;
  function ensureAudio(){
    if (!actx){
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) actx = new AC();
    }
    if (actx && actx.state === "suspended") actx.resume();
    return actx;
  }
  function note(freq, delay, vol){
    var ctx = ensureAudio();
    if (!ctx) return;
    var t = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol || 0.16, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(t); osc.stop(t + 0.6);
  }
  function chord(){
    [261.63, 329.63, 392, 523.25].forEach(function(f, i){ note(f, i * 0.07, 0.13); });
  }
  function pieceFreq(i){
    var semis = [0, 2, 4, 7, 9], idx = i % 15;
    var semi = semis[idx % 5] + Math.floor(idx / 5) * 12;
    return 261.63 * Math.pow(2, semi / 12);
  }

  /* ---------- section titles: letters assemble ---------- */
  document.querySelectorAll(".sec-head h2").forEach(function(h){
    var text = h.textContent;
    h.textContent = "";
    text.split("").forEach(function(ch, i){
      var s = document.createElement("span");
      s.className = "ch";
      s.textContent = ch === " " ? "\u00A0" : ch;
      s.style.transitionDelay = (i * 45) + "ms";
      h.appendChild(s);
    });
  });

  /* ---------- piece-wipe tab transitions ---------- */
  var wipe = document.getElementById("wipe");
  var wipeTiles = document.getElementById("wipeTiles");
  var wipeLabel = document.getElementById("wipeLabel");
  var tiles = [];
  for (var r = 0; r < 5; r++){
    for (var c = 0; c < 10; c++){
      var tile = document.createElement("i");
      tile.style.background = PALETTE[(c * 3 + r * 7 + ((c + r) % 3)) % PALETTE.length];
      tile.dataset.c = c; tile.dataset.r = r;
      wipeTiles.appendChild(tile);
      tiles.push(tile);
    }
  }
  var wiping = false, pendingWipe = null;
  var LABELS = { home: "PIECE", about: "ABOUT", info: "INFO", gallery: "GALLERY" };
  function wipeTo(id){
    var target = document.getElementById(id);
    if (!target) return;
    if (wiping){ pendingWipe = id; return; }
    wiping = true;
    wipe.classList.add("on");
    wipeLabel.textContent = LABELS[id] || id.toUpperCase();
    tiles.forEach(function(t){
      t.style.transition = "none";
      t.style.transformOrigin = "top";
      t.style.transform = "scaleY(0)";
    });
    void wipe.offsetWidth;
    tiles.forEach(function(t){
      var delay = (Number(t.dataset.c) + Number(t.dataset.r)) * 16;
      t.style.transition = "transform .34s cubic-bezier(.7,0,.2,1) " + delay + "ms";
      t.style.transform = "scaleY(1)";
    });
    setTimeout(function(){ wipeLabel.classList.add("show"); }, 190);
    setTimeout(function(){
      var y = id === "home" ? 0 : target.getBoundingClientRect().top + window.scrollY - 56;
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, y);
      document.documentElement.style.scrollBehavior = "";
      if (history.pushState) history.pushState(null, "", "#" + id);
      setActiveTab(id);
    }, 580);
    setTimeout(function(){
      wipeLabel.classList.remove("show");
      tiles.forEach(function(t){
        var delay = ((9 - Number(t.dataset.c)) + (4 - Number(t.dataset.r))) * 14;
        t.style.transition = "transform .34s cubic-bezier(.7,0,.2,1) " + delay + "ms";
        t.style.transformOrigin = "bottom";
        t.style.transform = "scaleY(0)";
      });
    }, 740);
    setTimeout(function(){
      wipe.classList.remove("on");
      wiping = false;
      if (pendingWipe){
        var next = pendingWipe;
        pendingWipe = null;
        wipeTo(next);
      }
    }, 740 + 13 * 14 + 360);
  }
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener("click", function(e){
      var id = a.getAttribute("href").slice(1);
      if (!document.getElementById(id) || reduced) return;
      e.preventDefault();
      ensureAudio();
      note(523.25, 0, 0.08);
      wipeTo(id);
    });
  });

  /* ---------- scrollspy + scroll progress ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  function setActiveTab(id){
    navLinks.forEach(function(a){
      a.classList.toggle("active", a.getAttribute("href") === "#" + id);
    });
  }
  if ("IntersectionObserver" in window){
    var spy = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting && !wiping) setActiveTab(en.target.id);
      });
    }, { rootMargin: "-38% 0px -55% 0px" });
    ["home", "about", "info", "gallery"].forEach(function(id){
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }
  var scrollBar = document.getElementById("scrollBar");
  function updateBar(){
    var max = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", updateBar, { passive: true });
  updateBar();

  /* ---------- hero pieces: tap to play ---------- */
  var tapped = {}, tappedCount = 0;
  var tapCountEl = document.getElementById("tapCount");
  pieces.forEach(function(el, i){
    el.addEventListener("click", function(){
      note(pieceFreq(i), 0, 0.17);
      if (!reduced){
        var base = getComputedStyle(el).transform;
        if (base === "none") base = "";
        el.animate([
          { transform: base },
          { transform: base + " scale(1.24) rotate(" + (i % 2 ? 14 : -14) + "deg)", offset: 0.35 },
          { transform: base }
        ], { duration: 500, easing: "cubic-bezier(.18,1.4,.32,1)" });
      }
      burstAt(el, 12, 80);
      if (!tapped[i]){
        tapped[i] = true;
        tappedCount++;
        tapCountEl.textContent = "· " + tappedCount + "/24";
        if (tappedCount === 24){
          chord();
          burstAt(poster, 44, 190);
          toast("All 24 pieces played — <b>one picture!</b>");
        }
      }
    });
  });

  /* ---------- assembly complete celebration ---------- */
  var prevP = heroProgress();
  window.addEventListener("scroll", function(){
    var p = heroProgress();
    if (!reduced && !wiping && prevP < 0.995 && p >= 0.995){
      burstAt(poster, 38, 170);
      toast("Assembled — <b>one picture ✓</b>");
      if (actx && actx.state === "running") chord();
    }
    prevP = p;
  }, { passive: true });

  /* ---------- hero parallax (desktop) ---------- */
  if (finePointer && !reduced){
    var stage = document.getElementById("stage");
    var posterWrap = poster.parentElement;
    var heroCopy = document.querySelector(".hero-copy");
    stage.addEventListener("pointermove", function(e){
      var nx = e.clientX / window.innerWidth - 0.5;
      var ny = e.clientY / window.innerHeight - 0.5;
      posterWrap.style.transform = "translate(" + (nx * 16) + "px," + (ny * 12) + "px) rotate(" + (nx * 1.4) + "deg)";
      heroCopy.style.transform = "translate(" + (nx * -12) + "px," + (ny * -7) + "px)";
    });
    stage.addEventListener("pointerleave", function(){
      posterWrap.style.transform = "";
      heroCopy.style.transform = "";
    });
  }

  /* ---------- 3D tilt cards + magnetic buttons (desktop) ---------- */
  if (finePointer && !reduced){
    document.querySelectorAll(".concept, .info-tile, .frame").forEach(function(el){
      el.addEventListener("pointermove", function(e){
        var r = el.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5;
        var ny = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = "transform .12s ease-out, opacity .3s ease";
        el.style.transform = "perspective(720px) rotateX(" + (ny * -7) + "deg) rotateY(" + (nx * 7) + "deg) translateY(-4px)";
      });
      el.addEventListener("pointerleave", function(){
        el.style.transition = "";
        el.style.transform = "";
      });
    });
    document.querySelectorAll(".btn").forEach(function(btn){
      btn.addEventListener("pointermove", function(e){
        var r = btn.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5;
        var ny = (e.clientY - r.top) / r.height - 0.5;
        btn.style.transform = "translate(" + (nx * 9) + "px," + (ny * 7) + "px)";
      });
      btn.addEventListener("pointerleave", function(){ btn.style.transform = ""; });
    });
  }

  /* ---------- cursor piece trail (desktop) ---------- */
  if (finePointer && !reduced){
    var lastTrail = 0;
    window.addEventListener("pointermove", function(e){
      var now = performance.now();
      if (now - lastTrail < 70 || wiping) return;
      lastTrail = now;
      var s = document.createElement("span");
      s.className = "trail";
      s.style.left = (e.clientX - 3) + "px";
      s.style.top = (e.clientY - 3) + "px";
      s.style.background = PALETTE[Math.floor(Math.random() * 5)];
      s.style.transform = "rotate(45deg)";
      document.body.appendChild(s);
      var a = s.animate([
        { transform: "rotate(45deg) scale(1)", opacity: 0.85 },
        { transform: "translateY(30px) rotate(200deg) scale(0.3)", opacity: 0 }
      ], { duration: 700, easing: "ease-out" });
      a.onfinish = function(){ s.remove(); };
    }, { passive: true });
  }

  /* ---------- about concepts: tap to spotlight ---------- */
  var conceptGrid = document.querySelector(".concept-grid");
  document.querySelectorAll(".concept").forEach(function(card, i){
    card.addEventListener("click", function(){
      var wasActive = card.classList.contains("active");
      document.querySelectorAll(".concept").forEach(function(x){ x.classList.remove("active"); });
      if (wasActive){
        conceptGrid.classList.remove("has-active");
      } else {
        card.classList.add("active");
        conceptGrid.classList.add("has-active");
        note([392, 493.88, 587.33][i], 0, 0.15);
        burstAt(card, 14, 90);
      }
    });
  });

  /* ---------- info tiles: tap to copy ---------- */
  document.querySelectorAll(".info-tile").forEach(function(tile){
    tile.title = "Tap to copy";
    tile.addEventListener("click", function(){
      var v = tile.querySelector(".v").textContent.replace(/\s+/g, " ").trim();
      note(659.25, 0, 0.13);
      burstAt(tile, 10, 70);
      function done(){ toast("Copied — <b>" + v + "</b>"); }
      if (navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(v).then(done, function(){ toast("<b>" + v + "</b>"); });
      } else {
        toast("<b>" + v + "</b>");
      }
    });
  });

  /* ---------- live countdown ---------- */
  var target = new Date("2027-02-15T00:00:00+09:00").getTime();
  var cdD = document.getElementById("cdD"), cdH = document.getElementById("cdH"),
      cdM = document.getElementById("cdM"), cdS = document.getElementById("cdS");
  function pad(n){ return (n < 10 ? "0" : "") + n; }
  function tickCountdown(){
    var diff = Math.max(0, target - Date.now());
    var d = Math.floor(diff / 86400000);
    var h = Math.floor(diff / 3600000) % 24;
    var m = Math.floor(diff / 60000) % 60;
    var s = Math.floor(diff / 1000) % 60;
    cdD.textContent = pad(d);
    cdH.textContent = pad(h);
    cdM.textContent = pad(m);
    if (cdS.textContent !== pad(s)){
      cdS.textContent = pad(s);
      if (!reduced){
        cdS.animate([
          { transform: "translateY(-4px) scale(1.12)" },
          { transform: "none" }
        ], { duration: 300, easing: "cubic-bezier(.18,1.5,.32,1)" });
      }
    }
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  /* ---------- gallery lightbox ---------- */
  var modal = document.getElementById("modal");
  var modalFrame = document.getElementById("modalFrame");
  var modalNo = document.getElementById("modalNo");
  var modalGlyph = document.getElementById("modalGlyph");
  var modalCount = document.getElementById("modalCount");
  var modalClose = document.getElementById("modalClose");
  var current = 0, lastFocus = null;

  function updateModal(dir){
    var frame = frames[current];
    var skin = skins.filter(function(s){ return frame.classList.contains(s); })[0] || "f-paper";
    modalFrame.className = "modal-frame " + skin;
    modalNo.textContent = frame.querySelector(".f-no").textContent;
    modalGlyph.textContent = frame.querySelector(".f-glyph").textContent;
    modalCount.textContent = (current + 1) + " / " + frames.length;
    if (dir && !reduced){
      modalFrame.animate([
        { transform: "perspective(800px) rotateY(" + (dir * 42) + "deg) scale(.94)", opacity: 0.4 },
        { transform: "none", opacity: 1 }
      ], { duration: 420, easing: "cubic-bezier(.18,1.3,.32,1)" });
    }
  }
  function openModal(i){
    current = i;
    lastFocus = document.activeElement;
    updateModal(0);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    note(pieceFreq(i * 2), 0, 0.13);
    modalClose.focus();
  }
  function closeModal(){
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function stepModal(dir){
    current = (current + dir + frames.length) % frames.length;
    updateModal(dir);
    note(pieceFreq(current * 2), 0, 0.11);
  }
  frames.forEach(function(frame, i){
    frame.tabIndex = 0;
    frame.setAttribute("role", "button");
    frame.setAttribute("aria-label", "Preview " + frame.querySelector(".f-no").textContent);
    frame.addEventListener("click", function(){ openModal(i); });
    frame.addEventListener("keydown", function(e){
      if (e.key === "Enter" || e.key === " "){
        e.preventDefault();
        openModal(i);
      }
    });
  });
  modalClose.addEventListener("click", closeModal);
  modal.querySelector("[data-close]").addEventListener("click", closeModal);
  document.getElementById("modalPrev").addEventListener("click", function(){ stepModal(-1); });
  document.getElementById("modalNext").addEventListener("click", function(){ stepModal(1); });
  document.addEventListener("keydown", function(e){
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    else if (e.key === "ArrowLeft") stepModal(-1);
    else if (e.key === "ArrowRight") stepModal(1);
  });
  var touchX = null;
  modal.addEventListener("touchstart", function(e){ touchX = e.touches[0].clientX; }, { passive: true });
  modal.addEventListener("touchend", function(e){
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) stepModal(dx < 0 ? 1 : -1);
    touchX = null;
  }, { passive: true });

  /* ---------- extra juice on existing buttons + finale ---------- */
  var shuffleBtn = document.getElementById("shuffleBtn");
  shuffleBtn.addEventListener("click", function(){
    burstAt(shuffleBtn, 18, 100);
    [523.25, 659.25, 783.99].forEach(function(f, i){ note(f, i * 0.06, 0.12); });
  });
  var icsBtn = document.getElementById("icsBtn");
  icsBtn.addEventListener("click", function(){
    burstAt(icsBtn, 18, 100);
    chord();
    toast("Saved — see you <b>Feb 15, 2027</b>");
  });
  var giant = document.getElementById("giant");
  giant.addEventListener("click", function(){
    chord();
    burstAt(giant, 46, 210);
    toast("Different pieces. <b>One picture.</b>");
    if (!reduced){
      giant.animate([
        { transform: "translateY(.18em) scale(.965)" },
        { transform: "translateY(.18em) scale(1)" }
      ], { duration: 550, easing: "cubic-bezier(.18,1.6,.32,1)" });
    }
  });

  /* ============================================================
     HAIRLINE FIGURE — nine blocks, one slab
     Isometric single-stroke solids. Pointer x drives assembly
     (left = scattered rest pose, right = one picture); the block
     nearest the pointer's rest position carries the one bright
     stroke. Hit-testing uses rest positions only, motion is a
     spring, stagger spreads by distance, loop sleeps when settled
     or offscreen. Works with mouse and touch drag.
     ============================================================ */
  (function(){
    var svg = document.getElementById("hairlineStage");
    var read = document.getElementById("hairlineRead");
    if (!svg) return;
    var NS = "http://www.w3.org/2000/svg";
    var S = 50, CX = 200, CY = 206;           /* scale + centre of the 400x320 frame */
    var COS = Math.cos(Math.PI / 6), SIN = 0.5; /* 2:1 isometric camera */
    function proj(x, y, z){
      return [CX + (x - y) * COS * S, CY + (x + y) * SIN * S - z * S];
    }

    /* 3x3 blocks; rest pose is a designed explode, never flat */
    var blocks = [];
    for (var gy = -1; gy <= 1; gy++){
      for (var gx = -1; gx <= 1; gx++){
        var i = blocks.length;
        var g = document.createElementNS(NS, "g");
        var sil = document.createElementNS(NS, "path");
        sil.setAttribute("class", "sil");
        var crease = document.createElementNS(NS, "path");
        crease.setAttribute("class", "crease");
        g.appendChild(sil); g.appendChild(crease);
        svg.appendChild(g);
        blocks.push({
          gx: gx, gy: gy, g: g, sil: sil, crease: crease,
          /* scattered rest: pushed out from centre, uneven heights */
          sx: gx * 1.62 + (seeded(i, 11) - 0.5) * 0.5,
          sy: gy * 1.62 + (seeded(i, 12) - 0.5) * 0.5,
          sz: 0.25 + seeded(i, 13) * 0.85,
          sh: 0.42 + seeded(i, 14) * 0.4,
          /* assembled: one slab, shared height */
          ax: gx * 0.92, ay: gy * 0.92, az: 0, ah: 0.58,
          t: 0, v: 0, delay: 0, lastKey: ""
        });
      }
    }
    /* paint back to front so near blocks hide far edges */
    blocks.slice().sort(function(a, b){ return (a.gx + a.gy) - (b.gx + b.gy); })
      .forEach(function(b){ svg.appendChild(b.g); });

    var REST = 0.16;                 /* rest is mostly scattered, slightly gathered */
    var target = REST, active = 4;   /* centre block holds the bright stroke at rest */
    var raf = 0, visible = true, lastNow = 0;

    function draw(b){
      var e = b.t;
      var x = b.sx + (b.ax - b.sx) * e;
      var y = b.sy + (b.ay - b.sy) * e;
      var z = b.sz + (b.az - b.sz) * e;
      var h = b.sh + (b.ah - b.sh) * e;
      var w = 0.42;                  /* half footprint */
      var key = x.toFixed(3) + "," + y.toFixed(3) + "," + z.toFixed(3) + "," + h.toFixed(3);
      if (key === b.lastKey) return;
      b.lastKey = key;
      var tB = proj(x - w, y - w, z + h), tR = proj(x + w, y - w, z + h);
      var tF = proj(x + w, y + w, z + h), tL = proj(x - w, y + w, z + h);
      var bR = proj(x + w, y - w, z),     bF = proj(x + w, y + w, z);
      var bL = proj(x - w, y + w, z);
      function pt(p){ return p[0].toFixed(1) + " " + p[1].toFixed(1); }
      /* silhouette hull + one dim crease (the top face's front edges) */
      b.sil.setAttribute("d", "M" + pt(tB) + "L" + pt(tR) + "L" + pt(bR) +
                              "L" + pt(bF) + "L" + pt(bL) + "L" + pt(tL) + "Z");
      b.crease.setAttribute("d", "M" + pt(tL) + "L" + pt(tF) + "L" + pt(tR));
    }
    function paint(){
      blocks.forEach(function(b, i){
        draw(b);
        b.sil.classList.toggle("hi", i === active);
      });
      read.textContent = target >= 0.92 ? "one picture"
                       : target <= REST + 0.02 ? "scattered" : "assembling";
    }

    function tick(now){
      raf = 0;
      if (!visible) return;
      var dt = Math.min(0.05, lastNow ? (now - lastNow) / 1000 : 0.016);
      lastNow = now;
      var moving = false;
      blocks.forEach(function(b){
        if (b.delay > 0){ b.delay -= dt; moving = true; return; }
        /* spring for continuous pointer input: k 100, c 18, m 1 */
        var a = 100 * (target - b.t) - 18 * b.v;
        b.v += a * dt;
        b.t += b.v * dt;
        if (Math.abs(target - b.t) > 0.0008 || Math.abs(b.v) > 0.004) moving = true;
        else { b.t = target; b.v = 0; }
      });
      paint();
      if (moving) raf = requestAnimationFrame(tick);
      else lastNow = 0;
    }
    function wake(){
      if (reduced){ blocks.forEach(function(b){ b.t = target; b.v = 0; b.delay = 0; }); paint(); return; }
      if (!raf && visible) raf = requestAnimationFrame(tick);
    }

    function onPointer(e){
      var r = svg.getBoundingClientRect();
      var fx = clamp((e.clientX - r.left) / r.width);
      var fy = clamp((e.clientY - r.top) / r.height);
      /* assembly follows pointer x, clamped to a composed range */
      var next = 0.04 + fx * 0.96;
      /* nearest block by REST screen position — hit areas never move */
      var px = fx * 400, py = fy * 320, best = 1e9, nextActive = active;
      blocks.forEach(function(b, i){
        var restX = b.sx + (b.ax - b.sx) * REST;
        var restY = b.sy + (b.ay - b.sy) * REST;
        var p = proj(restX, restY, b.sz + b.sh * 0.5);
        var d = (p[0] - px) * (p[0] - px) + (p[1] - py) * (p[1] - py);
        if (d < best){ best = d; nextActive = i; }
      });
      if (nextActive !== active){
        /* stagger spreads from the touched block, 40ms per step */
        var from = blocks[nextActive];
        blocks.forEach(function(b){
          b.delay = (Math.abs(b.gx - from.gx) + Math.abs(b.gy - from.gy)) * 0.04;
        });
        active = nextActive;
      }
      target = next;
      wake();
    }
    svg.addEventListener("pointermove", onPointer);
    svg.addEventListener("pointerdown", onPointer);
    svg.addEventListener("pointerleave", function(){
      target = REST; active = 4;
      blocks.forEach(function(b){
        b.delay = (Math.abs(b.gx) + Math.abs(b.gy)) * 0.04;
      });
      wake();
    });

    if ("IntersectionObserver" in window){
      new IntersectionObserver(function(entries){
        visible = entries[0].isIntersecting;
        if (visible) wake();
      }, { threshold: 0.05 }).observe(svg);
    }
    blocks.forEach(function(b){ b.t = REST; });
    paint();
  })();
})();
