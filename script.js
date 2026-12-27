/* 神威さつき プロフィールサイト v2（モック） */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* ---------- GA4（IDが仮のままなら送信しない） ---------- */
  var gaReady = /^G-[A-Z0-9]+$/.test(GA_ID) && GA_ID !== "G-XXXXXXXXXX";
  if (gaReady) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  }
  /* Microsoft Clarity（ヒートマップ・セッション記録） */
  if (typeof CLARITY_ID === "string" && CLARITY_ID) {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", CLARITY_ID);
  }

  function track(id, label) {
    if (gaReady && window.gtag) {
      window.gtag("event", "click_link", { link_id: id, link_label: label });
    }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-track]");
    if (a) track(a.getAttribute("data-track"), a.textContent.trim());
  });

  /* ---------- ヒーロー ---------- */
  document.title = SITE.name;
  $("brand").textContent = SITE.name;
  $("heroName").textContent = SITE.name;
  $("heroCore").textContent = SITE.core;
  $("heroTagline").textContent = SITE.tagline;

  /* 画像の自動検出：あれば差し替え、なければアタリのまま */
  function probeImage(base, onFound) {
    var i = 0;
    (function next() {
      if (i >= IMAGE_EXTS.length) return;
      var img = new Image();
      img.onload = function () { onFound(img); };
      img.onerror = function () { i++; next(); };
      img.src = IMAGE_DIR + "/" + base + "." + IMAGE_EXTS[i];
    })();
  }
  probeImage("hero", function (img) {
    img.alt = "";
    img.style.objectPosition = SITE.heroPosition || "center";
    $("heroArt").innerHTML = "";
    $("heroArt").appendChild(img);
  });

  /* ---------- 作品 ---------- */
  $("worksLead").textContent = WORKS_LEAD;
  $("worksList").innerHTML = WORKS.map(function (w) {
    var art = w.image
      ? '<a class="work-art-link" href="' + esc(w.url) + '" target="_blank" rel="noopener" data-track="' + esc(w.id) + '" aria-label="' + esc(w.title) + 'を読む">' +
        '<img src="' + esc(w.image) + '" alt="' + esc(w.title) + ' ロゴ"></a>'
      : '<span class="atari">作品ロゴ／イラスト アタリ</span>';
    return '<article class="work">' +
      '<div class="work-head">' +
        '<a class="work-title" href="' + esc(w.url) + '" target="_blank" rel="noopener" data-track="' + esc(w.id) + '">' + esc(w.title) + "</a>" +
        (w.note ? '<span class="badge">' + esc(w.note) + "</span>" : "") +
      "</div>" +
      '<p class="work-genre">' + esc(w.genre) + "</p>" +
      '<p class="work-hook">' + esc(w.hook) + "</p>" +
      '<div class="work-art">' + art + "</div>" +
      "</article>";
  }).join("");
  var wm = $("worksMore");
  wm.textContent = WORKS_MORE.label + " ↗";
  wm.href = WORKS_MORE.url;
  wm.setAttribute("data-track", WORKS_MORE.id);

  /* ---------- イラスト ---------- */
  var grid = $("illustGrid");
  var cells = [];
  for (var n = 1; n <= ILLUST_COUNT; n++) {
    var fig = document.createElement("figure");
    fig.innerHTML = '<span class="atari">illust' + ("0" + n).slice(-2) + "<br>アタリ</span>";
    grid.appendChild(fig);
    cells.push(fig);
  }
  cells.forEach(function (fig, idx) {
    probeImage("illust" + ("0" + (idx + 1)).slice(-2), function (img) {
      img.alt = "イラスト " + (idx + 1);
      fig.innerHTML = "";
      fig.appendChild(img);
    });
  });
  var im = $("illustMore");
  im.textContent = ILLUST_MORE.label + " ↗";
  im.href = ILLUST_MORE.url;
  im.setAttribute("data-track", ILLUST_MORE.id);

  /* ---------- プロフィール ---------- */
  $("profileRows").innerHTML = PROFILE.map(function (p) {
    return "<div><dt>" + esc(p.label) + "</dt><dd>" + esc(p.text) + "</dd></div>";
  }).join("");

  /* ---------- リンク ---------- */
  $("linkList").innerHTML = LINKS.map(function (l) {
    return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener" data-track="' +
      esc(l.id) + '">' + esc(l.label) + "</a></li>";
  }).join("");

  /* ---------- フッター ---------- */
  $("copy").textContent =
    "Copyright © " + new Date().getFullYear() + " Kamui Satsuki. All Rights Reserved.";

  /* ---------- 仕掛け：とことこ歩く猫 ---------- */
  var wrap = $("catWrap"), btn = $("catBtn"), bubble = $("catBubble"), img = $("catImg");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lines = ["ごはん", "草", "にゃーん", "んにゃーん？", "シャーーッッ！！"];
  var idx = 0;

  var x = 24, dir = 1, speed = 52, last = null, pausedUntil = 0, talkTimer = null;

  if (reduced) {
    /* 動きを減らす設定では、右下で座って待つだけ */
    wrap.style.left = "auto";
    wrap.style.right = "14px";
    img.src = "images/cat-still.png";
  } else {
    btn.classList.add("flip");
    wrap.classList.add("walking");
    function frame(t) {
      if (last === null) last = t;
      var dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      var w = wrap.offsetWidth;
      var max = window.innerWidth - w - 8;
      if (t > pausedUntil) {
        x += dir * speed * dt;
        if (x >= max) { x = max; dir = -1; btn.classList.remove("flip"); }
        if (x <= 8) { x = 8; dir = 1; btn.classList.add("flip"); }
        wrap.classList.add("walking");
      } else {
        wrap.classList.remove("walking");
      }
      wrap.style.transform = "translateX(" + x + "px)";
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  btn.addEventListener("click", function () {
    bubble.textContent = lines[idx % lines.length];
    idx++;
    /* 右半分にいるときは吹き出しを左向きに出す（画面外へのはみ出し防止） */
    var catX = reduced ? window.innerWidth : x + wrap.offsetWidth / 2;
    bubble.style.left = catX > window.innerWidth / 2 ? "auto" : "";
    bubble.style.right = catX > window.innerWidth / 2 ? "78px" : "";
    wrap.classList.add("talk", "hop");
    img.src = "images/cat-still.png";
    pausedUntil = performance.now() + 2200;
    track("cat", "歩く猫");
    clearTimeout(talkTimer);
    talkTimer = setTimeout(function () {
      wrap.classList.remove("talk", "hop");
      if (!reduced) img.src = "images/cat-walk.gif";
    }, 2200);
  });
})();
