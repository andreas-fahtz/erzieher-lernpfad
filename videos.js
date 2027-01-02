/* videos.js – zentrale Video-IDs für erzieher-lernpfad.de (angelegt 26.10.2026)
   ====================================================================================
   SO PFLEGST DU DIESE DATEI (nur im Teil DATEN, darunter nichts ändern):
   1. Ein Lernvideo ist auf YouTube online -> bei der Folge die YouTube-ID eintragen.
      Die ID sind die 11 Zeichen am Ende der Adresse:
      https://www.youtube.com/watch?v=AbCdEfGhIjK  ->  "E-17": "AbCdEfGhIjK"
   2. Datei speichern und bei IONOS hochladen (vorhandene Datei überschreiben).
      Die Folgenseiten selbst müssen dafür NICHT neu hochgeladen werden.
   Was die Seiten automatisch anzeigen:
   - ID eingetragen  -> Knopf „Video laden (YouTube)“ (lädt erst nach Klick, youtube-nocookie.com)
                        und auf der Startseite die Marke „Video“ neben der Folge
   - ID leer ("")    -> Hinweis „Das Video erscheint bald auf YouTube @erzieherlernpfad“
   ==================================================================================== */

/* ---------- DATEN: YouTube-ID je Folge ---------- */
var EL_VIDEOS = {
  "E-01": "", "E-02": "", "E-03": "", "E-04": "JToQnIqGWOE", "E-05": "", "E-06": "hJ-38TPCFcQ",
  "E-07": "", "E-08": "hYzEz7IC_E8", "E-09": "g0siMHkyyTQ", "E-10": "2JnY6uaVMps", "E-11": "ofxCFWDsw60", "E-12": "",
  "E-13": "-SOidVjiCss", "E-14": "AYmnc25x-t4", "E-15": "", "E-16": "vQTTnezxJ6Y", "E-17": "EgwMOSUwQfU", "E-18": "3lK4lndxrGI",
  "E-19": "lkclHbeVbY4", "E-20": "r9KCPVCggsw", "E-21": "", "E-22": "todD_fljGTM", "E-23": "oix8SahCdLM", "E-24": "Z7q7n1EL9I0",
  "E-25": "", "E-26": "hOX1A4ulhBI", "E-27": "fsh7YjYN7Rg", "E-28": "F0jRyBQuCK4", "E-29": "pPMB0Tzg_FE", "E-30": "FEDpQE1uvaw",
  "E-31": "K-_GuggIQOU", "E-32": "PD-N4tFtVdQ", "E-33": "Sqe2VsG0Bn8", "E-34": "acpmu4T08gI", "E-35": "CP_74Hv6XJ0", "E-36": "420LgDiz8og",
  "E-37": "EuVmMsE638A", "E-38": "", "E-39": "sHXomZRv778", "E-40": "LYdBDUvmOQc", "E-41": "MiL1EP4-trY", "E-42": "vBevtlKxUbo",
  "E-43": "", "E-44": "57jhqzEgLdA", "E-45": "SO9MLBiqnbM", "E-46": "VbSz2uvy7fc", "E-47": "", "E-48": "oG5f_ljjsQo",
  "E-49": "85m3jPqil3Y", "E-50": "oj1QAXQwyAg", "E-51": "", "E-52": "", "E-53": "zoBuKDLw-MQ", "E-54": "Tmr1J3WH8xc",
  "E-55": "kiRwisd4yYw", "E-56": "5BarT9-BL4Q", "E-57": "tLTLdiZEik4", "E-58": "", "E-59": "sHezrbjPnJ0", "E-60": "tE6ZMgjbcJ8",
  "E-61": "", "E-62": "xKmsX8aestQ", "E-63": "", "E-64": "", "E-65": "", "E-66": "yn7jsfF-vcM",
  "E-67": "", "E-68": "", "E-69": "2NkRPY-p5EU", "E-70": "rc963GggKNI", "E-71": "", "E-72": "",
  "E-73": "", "E-74": "FN1U4kB3YJI", "E-75": "", "E-76": "q1_ZVEqUN_Q", "E-77": "", "E-78": "",
  "E-79": "", "E-80": "-nS4ucwE_fw", "E-81": "vj3F9FHaNf8", "E-82": "PMHZ_GjIz9E", "E-83": "wOFzSA_gxuM", "E-84": "L1u8Ma-_rgo",
  "E-85": "", "E-86": "9w-F4SVbvrw", "E-87": "", "E-88": "sMmEclRsthQ", "E-89": "60PVK79BW-c", "E-90": "RfYOypCBoHo",
  "E-91": "", "E-92": "", "E-93": "", "E-94": "", "E-95": "", "E-96": "",
  "E-97": "", "E-98": "o_D928E62Bo", "E-99": "",
  /* Neue Sätze (Shorts, täglich 19 Uhr ab 01.12.2026) */
  "SM-01": "m1qEBo44DdA", "SM-02": "61uIzNefAo8", "SM-03": "0RyHv8NRSuM", "SM-04": "3u2HP1K_cV0", "SM-05": "kkfA4LumiuY", "SM-06": "F12I1cIoqv8",
  "SM-07": "px99UJa29Zs", "SM-08": "AZYyRJ9umsQ", "SM-09": "RVlv3AMgiUE", "SM-10": "w2CFz8JwLnU", "SM-11": "WlV6LAMCE0k", "SM-12": "OUxfzcWOZoY",
  "SM-13": "b0ZfxqPlYFs", "SM-14": "zGBKRAKyPUo", "SM-15": "ulow8E6DDJM", "SM-16": "pCEAkauM2LE", "SM-17": "9WDI8aLcjNU", "SM-18": "h4BysRCcnIs",
  "SM-19": "btW8qHfUdtM", "SM-20": "hW-I8Pb4U5E", "SM-21": "ginlEFxPyg8", "SM-22": "BNad9gMSMpc", "SM-23": "5BBj2ieCXH0", "SM-24": "Rv1QpUPxhQw",
  "SM-25": "jSkE_4YyO-0", "SM-26": "6bfqYnyhNM8", "SM-27": "ArvlHr8EJY8", "SM-28": "", "SM-29": "", "SM-30": "",
  "FL-01": "R2KJ-94s4iU", "FL-02": "T3C_dDg1Ct4", "FL-03": "FujUKBxbEXQ", "FL-04": "jRVhgD9CI4c", "FL-05": "iJIWCdynEIk", "FL-06": "E9dsV7sL4KU",
  "FL-07": ""
};

/* ==================== Ab hier nichts ändern ==================== */
(function () {
  function idOk(id) { return /^[A-Za-z0-9_-]{11}$/.test(id || ""); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* 1) Video-Kasten auf den Folgenseiten */
  var boxes = document.querySelectorAll(".vid[data-e]");
  for (var i = 0; i < boxes.length; i++) (function (v) {
    var id = EL_VIDEOS[v.getAttribute("data-e")];
    if (!idOk(id)) return; /* Hinweis „erscheint bald“ steht schon im HTML */
    var titel = v.getAttribute("data-titel") || "Lernvideo";
    v.innerHTML = '<div class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z" fill="#f2b63f"/></svg></div>' +
      '<div class="vtext"><b>Lernvideo zu dieser Folge</b>' + esc(titel) + ' · auf YouTube bei @erzieherlernpfad</div>' +
      '<button type="button">Video laden (YouTube)</button>' +
      '<small>Beim Laden werden Daten an YouTube (Google) übertragen – erst nach deinem Klick. Mehr in der <a href="datenschutz.html">Datenschutzerklärung</a>.</small>';
    v.querySelector("button").addEventListener("click", function () {
      v.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&amp;rel=0" title="Video: ' + esc(titel) +
        '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      v.style.padding = "0"; v.className += " laeuft";
    });
  })(boxes[i]);

  /* 2) Startseite: Marke „Video“ bei Folgen, deren Video online ist */
  var links = document.querySelectorAll("[data-e-liste]");
  for (var j = 0; j < links.length; j++) {
    if (idOk(EL_VIDEOS[links[j].getAttribute("data-e-liste")])) {
      var s = document.createElement("span");
      s.className = "vbadge"; s.textContent = "Video";
      links[j].lastChild.appendChild(s);
    }
  }
  /* 3) Buch-Karte in den Angebotskasten der Folgenseiten (ergänzt 28.11.2026) */
  var promo = document.querySelector(".promo");
  if (promo && !promo.querySelector(".buchkarte")) {
    var vb = document.querySelector(".vid[data-e]");
    var nr = vb ? vb.getAttribute("data-e") : "";
    var a = document.createElement("a");
    a.className = "buchkarte";
    a.href = "https://www.amazon.de/dp/B0HS2J144D";
    a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = '<img class="promo-thumb" src="bilder/cover-erzieherpruefung-kompakt.jpg" width="64" height="96" alt="" loading="lazy"><span class="tag">Taschenbuch</span><b>Buch „Erzieherprüfung kompakt“</b>' +
      (nr ? 'Dieses Thema (' + esc(nr) + ') und alle anderen Prüfungsthemen' : 'Alle Prüfungsthemen') +
      ' zum Nachlesen – mit QR-Code zu jedem Lernvideo.<span class="m">Bei Amazon ansehen →</span>';
    var erst = promo.querySelector("a.p1");
    if (erst && erst.nextSibling) promo.insertBefore(a, erst.nextSibling); else promo.appendChild(a);
  }
  /* 4) Hinweis „Neue Sätze“ in den Angebotskasten der Folgenseiten (ergänzt 30.11.2026) */
  if (promo && !document.querySelector(".ns-grid") && !promo.querySelector(".nskarte")) {
    var n = document.createElement("a");
    n.className = "nskarte";
    n.href = "neue-saetze.html";
    n.innerHTML = '<span class="tag gruen">Neu</span><b>Neue Sätze für Kita und Elternarbeit</b>Kurze Videos: Was Kinder in gut gemeinten Sätzen hören – und was wir stattdessen sagen können.<span class="m">Zu den Sätzen →</span>';
    promo.appendChild(n);
  }
  /* 5) Komfortfunktionen nachladen (Menü, Fortschritt, Suche – ergänzt 30.11.2026) */
  var u = document.createElement("script"); u.src = "ux.js?v=6"; u.defer = true; document.body.appendChild(u);
})();
