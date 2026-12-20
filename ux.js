/* ux.js – Komfortfunktionen für erzieher-lernpfad.de (ergänzt 30.11.2026)
   Wird automatisch von videos.js nachgeladen. Speichert nur im eigenen Browser
   (localStorage: abgehakte Folgen, zuletzt geöffnete Folge) – nichts wird übertragen. */
(function () {
  "use strict";
  var KEY_DONE = "el-erledigt", KEY_LAST = "el-zuletzt";
  function lies(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function schreib(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function el(tag, cls, html) { var x = document.createElement(tag); if (cls) x.className = cls; if (html != null) x.innerHTML = html; return x; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var done = lies(KEY_DONE, {});
  var hatVideo = function (code) { return typeof EL_VIDEOS !== "undefined" && /^[A-Za-z0-9_-]{11}$/.test(EL_VIDEOS[code] || ""); };

  /* ---------- 1) Menü auf dem Handy ---------- */
  var nav = document.querySelector(".kopf nav");
  if (nav) {
    var knopf = el("button", "menue-knopf", '<span></span><span></span><span></span>');
    knopf.type = "button"; knopf.setAttribute("aria-label", "Menü öffnen"); knopf.setAttribute("aria-expanded", "false");
    nav.insertBefore(knopf, nav.firstChild);
    knopf.addEventListener("click", function () {
      var auf = nav.classList.toggle("offen");
      knopf.setAttribute("aria-expanded", auf ? "true" : "false");
      knopf.setAttribute("aria-label", auf ? "Menü schließen" : "Menü öffnen");
    });
    var zu = function () { nav.classList.remove("offen"); knopf.setAttribute("aria-expanded", "false"); knopf.setAttribute("aria-label", "Menü öffnen"); };
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") zu(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("offen")) { zu(); knopf.focus(); } });
    nav.addEventListener("focusout", function (e) { if (nav.classList.contains("offen") && (!e.relatedTarget || !nav.contains(e.relatedTarget))) zu(); });
  }

  /* ---------- 2) Nach-oben-Knopf ---------- */
  var hoch = el("button", "nach-oben", "↑"); hoch.type = "button"; hoch.setAttribute("aria-label", "Nach oben");
  document.body.appendChild(hoch);
  hoch.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  hoch.tabIndex = -1; hoch.setAttribute("aria-hidden", "true");
  window.addEventListener("scroll", function () {
    var an = window.scrollY > 900;
    if (an !== hoch.classList.contains("sichtbar")) { hoch.classList.toggle("sichtbar", an); hoch.tabIndex = an ? 0 : -1; if (an) hoch.removeAttribute("aria-hidden"); else hoch.setAttribute("aria-hidden", "true"); }
  }, { passive: true });

  /* ---------- 3) Folgenseiten: Lesefortschritt, Lesezeit, Abhaken ---------- */
  var m = location.pathname.match(/e-(\d{3})\.html$/);
  if (m) {
    var code = "E-" + m[1].slice(1);
    var h1 = document.querySelector("main h1");
    /* „Zuletzt geöffnet“ erst speichern, wenn du auf der Seite etwas anklickst (z. B. Video, Abhaken, Link) */
    var merkLetzte = function (ev) { if (ev && ev.target && ev.target.closest && ev.target.closest(".kopf, header")) return; schreib(KEY_LAST, { code: code, url: m[0], titel: h1 ? h1.textContent.replace(/^Folge \d+:\s*/, "") : code, zeit: Date.now() }); document.removeEventListener("click", merkLetzte, true); };
    document.addEventListener("click", merkLetzte, true);

    var balken = el("div", "lese-balken"); document.body.appendChild(balken);
    window.addEventListener("scroll", function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      balken.style.width = (h > 0 ? Math.min(100, window.scrollY / h * 100) : 0) + "%";
    }, { passive: true });

    var spalte = document.querySelector(".spalte") || document.querySelector("main");
    if (h1 && spalte) {
      var woerter = (spalte.innerText || "").split(/\s+/).length;
      var min = Math.max(3, Math.round(woerter / 180)) + 3; /* Lesen + Video */
      var info = el("p", "lesezeit", "⏱ ca. " + min + " Minuten mit Video · Prüfungsfrage am Ende");
      var lf = h1.nextElementSibling; (lf || h1).insertAdjacentElement("afterend", info);
    }

    var pn = document.querySelector("nav.pn");
    if (pn) {
      var box = el("div", "abhaken");
      var btn = el("button", "abhaken-knopf"); btn.type = "button";
      var txt = el("p", "abhaken-text");
      function zeig() {
        var ok = !!done[code];
        btn.innerHTML = ok ? "✓ Gelernt – abgehakt" : "Diese Folge als gelernt abhaken";
        btn.classList.toggle("ist", ok);
        btn.setAttribute("aria-pressed", ok ? "true" : "false");
        var n = Object.keys(done).length;
        txt.innerHTML = ok ? "Stark! Du hast schon <b>" + n + " von 99</b> Folgen abgehakt. Wiederhole sie in einer Woche noch einmal."
                           : "Hak die Folge ab, wenn du die Prüfungsfrage ohne Vorlage beantworten kannst. So siehst du auf der Startseite deinen Fortschritt.";
      }
      btn.addEventListener("click", function () { if (done[code]) delete done[code]; else done[code] = Date.now(); schreib(KEY_DONE, done); zeig(); });
      zeig(); box.appendChild(btn); box.appendChild(txt);
      pn.parentNode.insertBefore(box, pn);
    }
  }

  /* ---------- 4) Startseite: Fortschritt, Weiterlernen, Suche, Video-Filter ---------- */
  var lern = document.getElementById("lernpfad");
  var links = document.querySelectorAll("[data-e-liste]");
  if (lern && links.length && !lern.hasAttribute("data-eigen")) { /* neue Startseite (20.12.2026) zeigt den Fortschritt selbst */
    var gesamt = links.length;
    function markiere() {
      var n = 0;
      for (var i = 0; i < links.length; i++) {
        var c = links[i].getAttribute("data-e-liste"), ok = !!done[c];
        links[i].classList.toggle("erledigt", ok); if (ok) n++;
      }
      var mods = lern.querySelectorAll("details.modul");
      for (var j = 0; j < mods.length; j++) {
        var ls = mods[j].querySelectorAll("[data-e-liste]"), d = 0;
        for (var k = 0; k < ls.length; k++) if (done[ls[k].getAttribute("data-e-liste")]) d++;
        var anz = mods[j].querySelector(".anz");
        if (anz) { if (!anz.dataset.orig) anz.dataset.orig = anz.textContent; anz.textContent = d ? d + " / " + ls.length + " gelernt" : anz.dataset.orig; anz.classList.toggle("fort", d > 0); }
      }
      return n;
    }
    var n = markiere();
    var last = lies(KEY_LAST, null);
    var sub = lern.querySelector(".sub");

    var leiste = el("div", "fortschritt");
    if (n || last) {
      var pct = Math.round(n / gesamt * 100);
      leiste.innerHTML = '<div class="f-zeile"><b>Dein Fortschritt</b><span>' + n + " von " + gesamt + " Folgen gelernt</span></div>" +
        '<div class="f-balken"><span style="width:' + pct + '%"></span></div>' +
        (last ? '<a class="weiter-lernen" href="' + esc(last.url) + '">Weiter mit ' + esc(last.code) + ": " + esc(last.titel) + " →</a>" : "") +
        '<small>Wird nur in diesem Browser gespeichert.</small>';
    } else {
      leiste.innerHTML = '<div class="f-zeile"><b>Tipp</b><span>Hak auf jeder Folgenseite ab, was du gelernt hast – hier siehst du dann deinen Fortschritt.</span></div>';
    }

    var such = el("div", "suche");
    such.innerHTML = '<label class="sr" for="folgen-suche">Folgen durchsuchen</label>' +
      '<input id="folgen-suche" type="search" placeholder="Thema suchen, z. B. Bindung, Piaget, § 8a …" autocomplete="off">' +
      '<label class="nur-video"><input type="checkbox" id="nur-video"> nur Folgen mit Video</label>' +
      '<p class="treffer" aria-live="polite"></p>';
    if (sub) { sub.insertAdjacentElement("afterend", leiste); leiste.insertAdjacentElement("afterend", such); }

    var inp = such.querySelector("#folgen-suche"), cb = such.querySelector("#nur-video"), tr = such.querySelector(".treffer");
    var mods = lern.querySelectorAll("details.modul");
    var offen0 = []; for (var o = 0; o < mods.length; o++) offen0.push(mods[o].open);
    function norm(s) { return s.toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss"); }
    function filter() {
      var q = norm(inp.value.trim()), nv = cb.checked, treffer = 0;
      for (var a = 0; a < mods.length; a++) {
        var lis = mods[a].querySelectorAll("li"), sichtbar = 0;
        for (var b = 0; b < lis.length; b++) {
          var l = lis[b].querySelector("[data-e-liste]");
          var c = l ? l.getAttribute("data-e-liste") : "";
          var passt = (!q || norm(lis[b].textContent).indexOf(q) >= 0) && (!nv || hatVideo(c));
          lis[b].style.display = passt ? "" : "none"; if (passt) sichtbar++;
        }
        mods[a].style.display = sichtbar ? "" : "none";
        mods[a].open = (q || nv) ? sichtbar > 0 : offen0[a];
        treffer += sichtbar;
      }
      tr.textContent = (q || nv) ? (treffer ? treffer + (treffer === 1 ? " Folge gefunden" : " Folgen gefunden") : "Keine Folge gefunden – versuch ein anderes Stichwort.") : "";
    }
    inp.addEventListener("input", filter); cb.addEventListener("change", filter);
  }

  /* ---------- 5) Seite „Neue Sätze“: Sprungziel hervorheben, Suche, Teilen ---------- */
  var grid = document.querySelector(".ns-grid");
  if (grid) {
    var karten = grid.querySelectorAll(".ns-karte");
    /* Fine & Lumi kennzeichnen und Filter Alle / Neue Sätze / Fine & Lumi */
    var nSM = 0, nFL = 0;
    for (var f0 = 0; f0 < karten.length; f0++) {
      if (/^fl-/.test(karten[f0].id)) { nFL++; karten[f0].classList.add("fl"); }
      else nSM++;
    }
    var fbox = el("div", "ns-filter"); fbox.setAttribute("role", "group"); fbox.setAttribute("aria-label", "Videos filtern");
    var modus = "alle";
    [["alle", "Alle (" + karten.length + ")"], ["sm", "Neue Sätze (" + nSM + ")"], ["fl", "Fine & Lumi (" + nFL + ")"]].forEach(function (o) {
      var fb = el("button", null, esc(o[1])); fb.type = "button"; fb.dataset.m = o[0]; fb.setAttribute("aria-pressed", o[0] === "alle" ? "true" : "false");
      fb.addEventListener("click", function () { modus = o[0]; var bs = fbox.querySelectorAll("button"); for (var q = 0; q < bs.length; q++) bs[q].setAttribute("aria-pressed", bs[q] === fb ? "true" : "false"); anwenden(); });
      fbox.appendChild(fb);
    });
    grid.parentNode.insertBefore(fbox, grid);
    var s2 = el("div", "suche");
    s2.innerHTML = '<label class="sr" for="satz-suche">Sätze durchsuchen</label><input id="satz-suche" type="search" placeholder="Satz suchen, z. B. weinen, Geschwister, Wut …" autocomplete="off"><p class="treffer" aria-live="polite"></p>';
    grid.parentNode.insertBefore(s2, grid);
    var i2 = s2.querySelector("input"), t2 = s2.querySelector(".treffer");
    function anwenden() {
      var q = i2.value.trim().toLowerCase(), n2 = 0;
      for (var a = 0; a < karten.length; a++) {
        var istFL = karten[a].classList.contains("fl");
        var p = (!q || karten[a].textContent.toLowerCase().indexOf(q) >= 0) && (modus === "alle" || (modus === "fl") === istFL);
        karten[a].style.display = p ? "" : "none"; if (p) n2++;
      }
      t2.textContent = q ? (n2 ? n2 + " Sätze gefunden" : "Kein Satz gefunden.") : "";
    }
    i2.addEventListener("input", anwenden);
    for (var z = 0; z < karten.length; z++) (function (k) {
      var b = el("button", "teilen", "Link teilen"); b.type = "button";
      b.addEventListener("click", function () {
        var url = location.origin + location.pathname + "#" + k.id, titel = (k.querySelector("h3") || {}).textContent || document.title;
        if (navigator.share) { navigator.share({ title: titel, url: url }).catch(function () {}); return; }
        var fertig = function () { b.textContent = "✓ Link kopiert"; setTimeout(function () { b.textContent = "Link teilen"; }, 2000); };
        if (navigator.clipboard) navigator.clipboard.writeText(url).then(fertig, function () { prompt("Link kopieren:", url); });
        else prompt("Link kopieren:", url);
      });
      k.appendChild(b);
    })(karten[z]);
    function ziel() {
      var id = decodeURIComponent(location.hash.slice(1)); if (!id) return;
      var k = document.getElementById(id); if (!k || !k.classList.contains("ns-karte")) return;
      for (var a = 0; a < karten.length; a++) karten[a].classList.remove("ziel");
      k.classList.add("ziel"); setTimeout(function () { k.scrollIntoView({ block: "center" }); }, 60);
    }
    window.addEventListener("hashchange", ziel); ziel();
  }
})();
