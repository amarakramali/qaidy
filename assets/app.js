/* =====================================================================
   Qaidy – Programm der Webseite
   Liest die Einträge aus daten.js und die Texte aus texte.js und baut
   daraus die Seite. Hier muss normalerweise nichts geändert werden.
   ===================================================================== */
(() => {
  "use strict";

  const DATEN = window.QAIDY_DATEN;
  const TEXTE = window.QAIDY_TEXTE || {};
  const E = (DATEN && DATEN.einstellungen) || {};

  const SPRACHEN = {
    ar: { html: "ar", dir: "rtl", locale: "ar-IQ", datum: "lang" },
    de: { html: "de", dir: "ltr", locale: "de-DE", datum: "lang" },
    // Badini: arabische Schrift, Zahlen wie im Irak, Datum nur in Ziffern
    ku: { html: "ku-Arab", dir: "rtl", locale: "ar-IQ", datum: "kurz" },
    en: { html: "en", dir: "ltr", locale: "en-GB", datum: "lang" }
  };
  const STANDARD_SPRACHE = "ar";
  const SPENDEN_SICHTBAR = 8;
  // So viele größte Spender stehen oben (daten.js: topSpender, 0 = ausblenden)
  const TOP_ANZAHL = E.topSpender == null ? 5 : Math.max(0, Math.floor(Number(E.topSpender)) || 0);

  // So viel ist 1 US-Dollar in der jeweiligen Währung wert
  const KURSE = Object.assign({ USD: 1 }, E.kurse);
  const HAUPT = KURSE[E.hauptwaehrung] ? E.hauptwaehrung : "USD";

  const SVG_ATTR = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const ICON = {
    // Familienzeichen: Haus mit Herz – wie oben auf der Seite
    logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M12 17.6s-3.4-2-3.4-4.3a1.8 1.8 0 0 1 3.4-.8 1.8 1.8 0 0 1 3.4.8c0 2.3-3.4 4.3-3.4 4.3z" fill="#F7B928" stroke="none"/></svg>',
    herz: `<svg ${SVG_ATTR}><path d="M12 20s-7-4.4-8.6-8.6C2.2 8.2 4.2 5 7.4 5c1.9 0 3.6 1.1 4.6 2.7C13 6.1 14.7 5 16.6 5c3.2 0 5.2 3.2 4 6.4C19 15.6 12 20 12 20z"/></svg>`,
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"/><path fill="currentColor" d="M9.1 7.6c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.7c.1.3 0 .5-.1.7l-.5.6c-.1.1-.2.3 0 .5.5.9 1.3 1.7 2.3 2.3.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.7-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.5.4-1.3.6-2 .4-2.6-.7-4.7-2.8-5.4-5.4-.2-.7 0-1.5.4-2z"/></svg>'
  };

  // Vorschau-Daten: nur sichtbar, solange in daten.js noch nichts eingetragen ist
  const BEISPIEL = {
    spenden: [
      { datum: "2026-10-30", name: "آزاد", betrag: 100, waehrung: "USD" },
      { datum: "2026-10-29", name: "Dilan & Rêber", betrag: 500, waehrung: "EUR",
        notiz: { ar: "للطريق", de: "Für den Weg", ku: "بۆ رێکێ", en: "For the path" } },
      { datum: "2026-10-27", anonym: true, betrag: 250000, waehrung: "IQD" },
      { datum: "2026-10-24", name: "شيرين", betrag: 200, waehrung: "USD" },
      { datum: "2026-10-21", name: "Nadia", betrag: 30, waehrung: "EUR" },
      { datum: "2026-10-18", name: "دلشاد", betrag: 100000, waehrung: "IQD" },
      { datum: "2026-10-12", anonym: true, betrag: 50, waehrung: "USD" },
      { datum: "2026-10-08", name: "سامي", betrag: 150, waehrung: "USD" },
      { datum: "2026-10-03", name: "Rojin", betrag: 20, waehrung: "EUR" },
      { datum: "2026-09-28", name: "كاوا", betrag: 75000, waehrung: "IQD" },
      { datum: "2026-09-20", name: "آزاد", betrag: 150, waehrung: "USD" }
    ],
    projekte: [
      {
        datum: "2026-10-26",
        titel: { ar: "تصليح الطريق إلى جبل كاراجال", de: "Weg zum Karajal-Berg ausgebessert", ku: "چاکرنا رێکا چیایێ کاراجال", en: "Repaired the path to Mount Karajal" },
        text: { ar: "اشترينا الحصى والإسمنت، وعمل شباب العائلة يومين على الطريق.", de: "Schotter und Zement gekauft, die jungen Männer der Familie haben zwei Tage am Weg gearbeitet.", ku: "مە کەڤر و چیمەنتۆ کڕی، و گەنجێن مالباتێ دوو رۆژان ل سەر رێکێ کار کر.", en: "We bought gravel and cement, and the young men of the family worked on the path for two days." },
        bilder: [
          { src: "bilder/beispiel-weg-vorher.svg", text: { ar: "قبل", de: "Vorher", ku: "بەری", en: "Before" } },
          { src: "bilder/beispiel-weg.svg", text: { ar: "بعد", de: "Nachher", ku: "پشتی", en: "After" } }
        ]
      },
      {
        datum: "2026-10-15",
        titel: { ar: "خزان ماء جديد للبيت الكبير", de: "Neuer Wassertank für das große Haus", ku: "تانکیەکا ئاڤێ یا نوی بۆ مالا مەزن", en: "New water tank for the big house" },
        text: { ar: "خزان سعة ٢٠٠٠ لتر مع التركيب.", de: "Tank mit 2.000 Litern, inklusive Einbau.", ku: "تانکیەکا ٢٠٠٠ لیتری دگەل دانانێ.", en: "2,000-litre tank including installation." },
        bilder: ["bilder/beispiel-wasser.svg"]
      },
      {
        datum: "2026-10-05",
        titel: { ar: "مستلزمات مدرسية للأطفال", de: "Schulsachen für die Kinder", ku: "پێدڤیێن قوتابخانێ بۆ زارۆکان", en: "School supplies for the children" },
        text: { ar: "حقائب ودفاتر وأقلام لـ ١٢ طفلاً.", de: "Taschen, Hefte und Stifte für 12 Kinder.", ku: "جانتە، دەفتەر و پێنووس بۆ ١٢ زارۆکان.", en: "Bags, notebooks and pens for 12 children." }
      }
    ]
  };

  let sprache = STANDARD_SPRACHE;
  let alleSpenden = false;
  let suche = "";
  let fotoListen = [];
  let betrachter = { bilder: [], titel: "", index: 0 };
  const warnungen = new Set();

  const $ = (id) => document.getElementById(id);

  // ---------- Hilfen ----------

  function esc(wert) {
    return String(wert == null ? "" : wert).replace(/[&<>"']/g, (z) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[z]
    ));
  }

  function t(schluessel, werte) {
    let text = (TEXTE[sprache] || {})[schluessel] || (TEXTE.de || {})[schluessel] || schluessel;
    if (werte) Object.keys(werte).forEach((k) => { text = text.split("{" + k + "}").join(werte[k]); });
    return text;
  }

  // Text aus den Daten in der gewählten Sprache – sonst die erste vorhandene
  function lokal(wert) {
    if (wert == null) return "";
    if (typeof wert !== "object") return String(wert);
    return wert[sprache] || wert.ar || wert.de || wert.en || wert.ku || Object.values(wert)[0] || "";
  }

  function warne(text) {
    if (warnungen.has(text)) return;
    warnungen.add(text);
    console.warn("Qaidy: " + text);
  }

  function zahl(wert, optionen) {
    return new Intl.NumberFormat(SPRACHEN[sprache].locale, optionen).format(wert);
  }

  // Arabisch und Kurdisch: Währung als Wort – verständlicher als "US$" oder "د.ع."
  const WAEHRUNG_WORT = {
    ar: { USD: "دولار", IQD: "دينار", EUR: "يورو" },
    ku: { USD: "دۆلار", IQD: "دینار", EUR: "یۆرۆ" }
  };

  function geld(betrag, waehrung) {
    const stellen = waehrung === "IQD" || Number.isInteger(betrag) ? 0 : 2;
    const ziffern = { minimumFractionDigits: stellen, maximumFractionDigits: stellen };
    const wort = (WAEHRUNG_WORT[sprache] || {})[waehrung];
    if (wort) return zahl(betrag, ziffern) + " " + wort;
    try {
      return zahl(betrag, Object.assign({ style: "currency", currency: waehrung, currencyDisplay: "narrowSymbol" }, ziffern));
    } catch (fehler) {
      return zahl(betrag, ziffern) + " " + waehrung;
    }
  }

  function datumText(iso) {
    const teile = String(iso || "").split("-").map(Number);
    if (teile.length !== 3 || teile.some((z) => !z)) return "";
    const optionen = SPRACHEN[sprache].datum === "kurz"
      ? { day: "numeric", month: "numeric", year: "numeric" }
      : { day: "numeric", month: "long", year: "numeric" };
    return new Intl.DateTimeFormat(SPRACHEN[sprache].locale, optionen).format(new Date(teile[0], teile[1] - 1, teile[2]));
  }

  function waehrungVon(eintrag) {
    return String(eintrag.waehrung || HAUPT).toUpperCase();
  }

  function betragVon(eintrag) {
    if (eintrag.betrag == null || eintrag.betrag === "") return 0;
    const betrag = Number(eintrag.betrag);
    if (!Number.isFinite(betrag)) {
      warne("Betrag ist keine Zahl: " + JSON.stringify(eintrag));
      return 0;
    }
    return betrag;
  }

  function inUSD(betrag, waehrung) {
    const kurs = KURSE[waehrung];
    if (!kurs) {
      warne("Kein Wechselkurs für " + waehrung + " in daten.js");
      return 0;
    }
    return betrag / kurs;
  }


  const nachDatum = (a, b) => String(b.datum || "").localeCompare(String(a.datum || ""));

  function daten() {
    const spenden = (DATEN && DATEN.spenden) || [];
    const projekte = (DATEN && DATEN.projekte) || [];
    // Weitere Einnahmen (z. B. Weide, Wechselgewinn) – keine Spenden, werden getrennt gezählt
    const einnahmen = (DATEN && DATEN.einnahmen) || [];
    if (E.beispieldaten && spenden.length === 0 && projekte.length === 0 && einnahmen.length === 0) {
      return { beispiel: true, spenden: BEISPIEL.spenden, projekte: BEISPIEL.projekte, einnahmen: [] };
    }
    return { beispiel: false, spenden, projekte, einnahmen };
  }

  // ---------- Seite aufbauen ----------

  function renderTexte() {
    document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = t(el.dataset.t); });
    document.querySelectorAll("[data-t-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.tAria)); });
    document.querySelectorAll("[data-t-placeholder]").forEach((el) => { el.setAttribute("placeholder", t(el.dataset.tPlaceholder)); });
    document.querySelectorAll("[data-sprache]").forEach((knopf) => {
      knopf.setAttribute("aria-pressed", String(knopf.dataset.sprache === sprache));
    });
    document.title = t("seitentitel");
    $("jahr").textContent = zahl(new Date().getFullYear(), { useGrouping: false });
  }

  // Oben steht nur, was gespendet wurde – genau je Währung, ohne Umrechnung.
  // So ändert sich die Zahl nur bei neuen Spenden, nicht mit dem Wechselkurs.
  function renderKasse(d) {
    const summen = {};
    d.spenden.forEach((s) => {
      const w = waehrungVon(s);
      summen[w] = (summen[w] || 0) + betragVon(s);
    });
    // Hauptwährung zuerst, dann die übrigen in fester Reihenfolge
    const reihenfolge = [HAUPT].concat(["USD", "EUR", "IQD"].filter((w) => w !== HAUPT), Object.keys(summen));
    const waehrungen = reihenfolge.filter((w, i) => summen[w] > 0 && reihenfolge.indexOf(w) === i);
    $("summen").innerHTML = waehrungen.length
      ? waehrungen.map((w) => '<p class="kasse-betrag"><bdi>' + esc(geld(Math.round(summen[w] * 100) / 100, w)) + "</bdi></p>").join("")
      : '<p class="kasse-betrag"><bdi>' + esc(geld(0, HAUPT)) + "</bdi></p>";
    $("anzahl-spenden").textContent = t("anzahlSpenden", { n: zahl(d.spenden.length) });

    // Datum aus daten.js (aktualisiert) – sonst das neueste Datum der Einträge
    const letztes = d.spenden.concat(d.projekte, d.einnahmen, d.beispiel ? [] : [{ datum: E.aktualisiert }])
      .map((x) => String(x.datum || "")).filter(Boolean).sort().pop();
    $("stand").textContent = letztes ? t("stand", { d: datumText(letztes) }) : "";
  }

  // Die größten Spender: alle Spenden einer Person zusammengezählt – anonyme zählen nicht mit
  function renderTopSpender(d) {
    const personen = new Map();
    d.spenden.slice().sort(nachDatum).forEach((s) => {
      const name = String(s.name || "").trim();
      const betrag = betragVon(s);
      if (s.anonym || !name || betrag <= 0) return;
      // gleicher Name = gleiche Person, auch bei anderer Groß-/Kleinschreibung
      const schluessel = name.toLocaleLowerCase().replace(/\s+/g, " ");
      const person = personen.get(schluessel) || { name, usd: 0, summen: {} };
      const waehrung = waehrungVon(s);
      person.usd += inUSD(betrag, waehrung);
      person.summen[waehrung] = (person.summen[waehrung] || 0) + betrag;
      personen.set(schluessel, person);
    });
    const top = Array.from(personen.values()).sort((a, b) => b.usd - a.usd).slice(0, TOP_ANZAHL);
    $("top-spender").hidden = top.length === 0;
    $("top-liste").innerHTML = top.map(topHtml).join("");
  }

  function topHtml(person, i) {
    // Genaue Beträge je Währung, ohne Umrechnung (umgerechnet wird nur für die Reihenfolge)
    const betrag = Object.keys(person.summen)
      .map((w) => geld(Math.round(person.summen[w] * 100) / 100, w))
      .join(" + ");
    return '<li class="spende">' +
      '<span class="avatar" aria-hidden="true">' + esc(zahl(i + 1)) + "</span>" +
      '<span class="spende-text">' +
        '<span class="spende-zeile">' +
          '<span class="spende-name"><bdi>' + esc(person.name) + "</bdi></span>" +
          '<bdi class="spende-betrag">' + esc(betrag) + "</bdi>" +
        "</span>" +
      "</span>" +
    "</li>";
  }

  // Für die Suche: Schreibvarianten angleichen, damit z. B. "احمد" auch "أحمد" findet,
  // "ي" auch "ی"/"ى", "ك" auch "ک"/"گ", "ة" auch "ه" – und Groß-/Kleinschreibung egal ist.
  function suchForm(text) {
    return String(text || "")
      .normalize("NFKD")                                   // أ إ آ ؤ ئ → Grundbuchstabe + Hamza-Zeichen
      .replace(/[̀-ًͯ-ٰٟـ]/g, "") // Akzente, Vokalzeichen, Hamza, Tatweel weg
      .toLocaleLowerCase()
      .replace(/[ٱ]/g, "ا")
      .replace(/[ىیێ]/g, "ي")
      .replace(/[کگ]/g, "ك")
      .replace(/[ةە]/g, "ه")
      .replace(/ۆ/g, "و")
      .replace(/چ/g, "ج")
      .replace(/ڤ/g, "ف")
      .replace(/پ/g, "ب")
      .replace(/ژ/g, "ز")
      .replace(/\s+/g, " ")
      .trim();
  }

  function renderSpenden(d) {
    const alle = d.spenden.slice().sort(nachDatum);
    const begriff = suchForm(suche);
    // Jedes eingegebene Wort muss im Namen vorkommen (Reihenfolge egal)
    const woerter = begriff ? begriff.split(" ") : [];
    const liste = woerter.length
      ? alle.filter((s) => {
          const name = suchForm(s.anonym ? "" : s.name);
          return woerter.every((w) => name.includes(w));
        })
      : alle;
    const sichtbar = woerter.length || alleSpenden ? liste : liste.slice(0, SPENDEN_SICHTBAR);
    $("spenden-liste").innerHTML = sichtbar.length
      ? sichtbar.map(spendeHtml).join("")
      : '<li class="leer">' + esc(t(woerter.length ? "keineTreffer" : "keineSpenden")) + "</li>";

    $("suche-info").textContent = woerter.length && liste.length ? t("treffer", { n: zahl(liste.length) }) : "";
    $("suche-leeren").hidden = !suche;

    const mehr = $("spenden-mehr");
    mehr.hidden = woerter.length > 0 || liste.length <= SPENDEN_SICHTBAR;
    mehr.textContent = alleSpenden ? t("wenigerZeigen") : t("alleSpenden", { n: zahl(liste.length) });
    mehr.setAttribute("aria-expanded", String(alleSpenden));
  }

  function spendeHtml(s) {
    const name = String(s.name || "").trim();
    const anonym = Boolean(s.anonym) || !name;
    const zeichen = anonym ? "♥" : Array.from(name)[0].toUpperCase();
    return '<li class="spende">' +
      '<span class="avatar" aria-hidden="true">' + esc(zeichen) + "</span>" +
      '<span class="spende-text">' +
        '<span class="spende-zeile">' +
          '<span class="spende-name"><bdi>' + esc(anonym ? t("anonym") : name) + "</bdi></span>" +
          '<bdi class="spende-betrag">' + esc(geld(betragVon(s), waehrungVon(s))) + "</bdi>" +
        "</span>" +
        (s.datum ? '<span class="spende-klein">' + esc(datumText(s.datum)) + "</span>" : "") +
        (s.notiz ? '<span class="spende-klein">' + esc(lokal(s.notiz)) + "</span>" : "") +
      "</span>" +
    "</li>";
  }

  function renderEinnahmen(d) {
    $("einnahmen").hidden = d.einnahmen.length === 0;
    $("einnahmen-liste").innerHTML = d.einnahmen.map((e) => (
      '<li class="spende">' +
        '<span class="avatar avatar-einnahme" aria-hidden="true">+</span>' +
        '<span class="spende-text">' +
          '<span class="spende-zeile">' +
            '<span class="spende-name"><bdi>' + esc(lokal(e.titel)) + "</bdi></span>" +
            '<bdi class="spende-betrag">' + esc(geld(betragVon(e), waehrungVon(e))) + "</bdi>" +
          "</span>" +
          (e.datum ? '<span class="spende-klein">' + esc(datumText(e.datum)) + "</span>" : "") +
          (e.notiz ? '<span class="spende-klein">' + esc(lokal(e.notiz)) + "</span>" : "") +
        "</span>" +
      "</li>"
    )).join("");
    // Summe je Währung, genau und ohne Umrechnung
    const summen = {};
    d.einnahmen.forEach((e) => { const w = waehrungVon(e); summen[w] = (summen[w] || 0) + betragVon(e); });
    $("einnahmen-summe").innerHTML = d.einnahmen.length
      ? esc(t("einnahmenSumme")) + " " + Object.keys(summen).map((w) => "<bdi>" + esc(geld(summen[w], w)) + "</bdi>").join(" + ")
      : "";
  }

  // Arbeiten und Projekte: Text und Fotos, ohne Beträge
  function renderProjekte(d) {
    fotoListen = [];
    const liste = d.projekte.slice().sort(nachDatum);
    $("beitraege").innerHTML = liste.length
      ? liste.map(beitragHtml).join("")
      : '<p class="leer">' + esc(t("keineProjekte")) + "</p>";
  }

  function beitragHtml(a) {
    const titel = lokal(a.titel);
    const bilder = (a.bilder || [])
      .map((b) => (typeof b === "string" ? { src: b } : b))
      .filter((b) => b && b.src)
      .map((b) => ({ src: b.src, text: lokal(b.text) }));
    const nr = fotoListen.push({ bilder, titel }) - 1;
    return '<article class="beitrag">' +
      '<div class="beitrag-inhalt">' +
        '<div class="beitrag-kopf">' +
          '<span class="beitrag-zeichen">' + ICON.logo + "</span>" +
          '<span class="beitrag-wer"><strong>' + esc(t("familie")) + '</strong><span class="beitrag-datum">' + esc(datumText(a.datum)) + "</span></span>" +
        "</div>" +
        "<h3>" + esc(titel) + "</h3>" +
        (a.text ? "<p>" + esc(lokal(a.text)) + "</p>" : "") +
      "</div>" +
      fotosHtml(bilder, nr, titel) +
      // Wie bei Facebook: unter jedem Beitrag ein Knopf zum Teilen
      '<div class="beitrag-aktionen">' +
        '<a class="aktion" href="' + esc("https://wa.me/?text=" + encodeURIComponent(titel + "\n" + teilAdresse() + "#projekte")) + '" target="_blank" rel="noopener">' +
          ICON.whatsapp + "<span>" + esc(t("teilenWhatsapp")) + "</span>" +
        "</a>" +
      "</div>" +
    "</article>";
  }

  // Videos erkennt die Seite an der Dateiendung (z. B. bilder/projekte/video-1.mp4)
  function istVideo(src) {
    return /\.(mp4|webm|mov|m4v)$/i.test(String(src || "").split(/[?#]/)[0]);
  }

  function fotosHtml(bilder, nr, titel) {
    if (!bilder.length) return "";
    const zeigen = bilder.slice(0, 4);
    return '<div class="fotos fotos-' + zeigen.length + '">' +
      zeigen.map((b, i) => {
        const mehr = i === 3 && bilder.length > 4 ? '<span class="foto-mehr">+' + esc(zahl(bilder.length - 4)) + "</span>" : "";
        const video = istVideo(b.src);
        // Bei Videos zeigt "#t=0.5" ein Standbild als Vorschau, abgespielt wird erst im Betrachter
        const vorschau = video
          ? '<video src="' + esc(b.src) + '#t=0.5" preload="metadata" muted playsinline tabindex="-1" aria-hidden="true"></video>' +
            (mehr ? "" : '<span class="foto-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span>')
          : '<img src="' + esc(b.src) + '" alt="" loading="lazy" decoding="async">';
        const label = t(video ? "videoAbspielen" : "fotoOeffnen") + ": " + (b.text || titel);
        return '<button type="button" class="foto" data-beitrag="' + nr + '" data-bild="' + i + '" aria-label="' + esc(label) + '">' +
          vorschau + mehr +
        "</button>";
      }).join("") +
    "</div>";
  }

  function renderSpendenWie(beispiel) {
    const konto = E.spendenkonto || {};
    const nummer = String(E.whatsapp || "").replace(/\D/g, "");
    const waLink = nummer
      ? "https://wa.me/" + nummer + "?text=" + encodeURIComponent(t("whatsappNachricht"))
      : beispiel ? "https://wa.me/" : "";
    const hatKonto = Boolean(konto.iban);
    const hatPaypal = Boolean(konto.paypal);
    let html = "";

    if (hatKonto) {
      html += '<dl class="konto">' +
        kontoZeile("inhaber", konto.inhaber, false) +
        kontoZeile("iban", konto.iban, true) +
        kontoZeile("bic", konto.bic, true) +
      "</dl>";
    }
    if (hatPaypal) {
      html += '<a class="knopf knopf-blau knopf-block" href="' + esc(konto.paypal) + '" target="_blank" rel="noopener">' + ICON.herz + "<span>" + esc(t("paypal")) + "</span></a>";
    }
    if (!hatKonto && !hatPaypal) {
      html += "<p>" + esc(waLink ? t("spendenBald") : t("spendenBaldOhneWhatsapp")) + "</p>";
    } else if (waLink) {
      html += '<p class="mit-abstand">' + esc(t("spendenFrage")) + "</p>";
    }
    if (waLink) {
      html += '<a class="knopf knopf-whatsapp knopf-block" href="' + esc(waLink) + '" target="_blank" rel="noopener">' + ICON.whatsapp + "<span>" + esc(t("whatsappSchreiben")) + "</span></a>";
    }
    $("spenden-wie-inhalt").innerHTML = html;
  }

  function kontoZeile(schluessel, wert, kopierbar) {
    if (!wert) return "";
    // ohne Leerzeichen kopieren – manche Banking-Apps lehnen eine IBAN mit Leerzeichen ab
    const knopf = kopierbar
      ? ' <button type="button" class="knopf knopf-neutral knopf-klein" data-kopieren="' + esc(String(wert).replace(/\s+/g, "")) + '">' + esc(t("kopieren")) + "</button>"
      : "";
    return '<div class="konto-zeile"><dt>' + esc(t(schluessel)) + '</dt><dd><bdi class="konto-wert">' + esc(wert) + "</bdi>" + knopf + "</dd></div>";
  }

  function teilAdresse() {
    let adresse = E.adresse || location.href.split("#")[0].split("?")[0];
    if (sprache !== STANDARD_SPRACHE) adresse += (adresse.includes("?") ? "&" : "?") + "lang=" + sprache;
    return adresse;
  }

  function renderTeilen() {
    const adresse = teilAdresse();
    $("teilen-whatsapp").href = "https://wa.me/?text=" + encodeURIComponent(t("teilNachricht") + "\n" + adresse);
    $("teilen-facebook").href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(adresse);
  }

  function renderAlles() {
    renderTexte();
    const hinweis = $("beispiel-hinweis");
    if (!DATEN) {
      hinweis.textContent = t("datenFehler");
      hinweis.hidden = false;
      return;
    }
    const d = daten();
    hinweis.hidden = !d.beispiel;
    renderKasse(d);
    renderTopSpender(d);
    renderSpenden(d);
    renderEinnahmen(d);
    renderProjekte(d);
    renderSpendenWie(d.beispiel);
    renderTeilen();
    nachDemAufbau();
  }

  // Titelbild aus daten.js – leer gelassen zeigt die Seite stattdessen gemalte Berge
  function renderTitelbild() {
    const img = $("titelbild");
    if (!img || E.titelbild === undefined) return;
    if (!E.titelbild) img.remove();
    else if (img.getAttribute("src") !== E.titelbild) img.src = E.titelbild;
  }

  // ---------- Sprache ----------

  function startSprache() {
    const ausLink = new URLSearchParams(location.search).get("lang");
    if (SPRACHEN[ausLink]) return ausLink;
    try {
      const gemerkt = localStorage.getItem("qaidy-sprache");
      if (SPRACHEN[gemerkt]) return gemerkt;
    } catch (fehler) { /* z. B. privater Modus */ }
    return STANDARD_SPRACHE;
  }

  function setzeSprache(neu, merken) {
    sprache = SPRACHEN[neu] ? neu : STANDARD_SPRACHE;
    document.documentElement.lang = SPRACHEN[sprache].html;
    document.documentElement.dir = SPRACHEN[sprache].dir;
    if (merken) {
      try { localStorage.setItem("qaidy-sprache", sprache); } catch (fehler) { /* z. B. privater Modus */ }
      try {
        const url = new URL(location.href);
        if (sprache === STANDARD_SPRACHE) url.searchParams.delete("lang");
        else url.searchParams.set("lang", sprache);
        history.replaceState(null, "", url);
      } catch (fehler) { /* z. B. bei geöffneter Datei (file://) */ }
    }
    renderAlles();
  }

  // ---------- Kopieren ----------

  async function kopiere(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (fehler) {
      const feld = document.createElement("textarea");
      feld.value = text;
      feld.setAttribute("readonly", "");
      feld.style.position = "fixed";
      feld.style.opacity = "0";
      document.body.appendChild(feld);
      feld.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (fehler2) { ok = false; }
      feld.remove();
      return ok;
    }
  }

  // ---------- Bildbetrachter ----------

  function oeffneFoto(nr, index) {
    const eintrag = fotoListen[nr];
    if (!eintrag || !eintrag.bilder[index]) return;
    const dialog = $("bildbetrachter");
    if (typeof dialog.showModal !== "function") {
      window.open(eintrag.bilder[index].src, "_blank", "noopener");
      return;
    }
    betrachter = { bilder: eintrag.bilder, titel: eintrag.titel, index };
    zeigeFoto();
    dialog.showModal();
  }

  function stoppeVideo() {
    const vid = $("betrachter-video");
    vid.pause();
    vid.removeAttribute("src");
    vid.load();
    vid.hidden = true;
  }

  function zeigeFoto() {
    const bild = betrachter.bilder[betrachter.index];
    const img = $("betrachter-bild");
    if (istVideo(bild.src)) {
      img.hidden = true;
      img.removeAttribute("src");
      const vid = $("betrachter-video");
      vid.hidden = false;
      vid.src = bild.src;
      vid.setAttribute("aria-label", bild.text || betrachter.titel);
      const start = vid.play();
      if (start && start.catch) start.catch(() => { /* Browser erlaubt kein Autoplay – dann tippt man auf Play */ });
    } else {
      stoppeVideo();
      img.hidden = false;
      img.src = bild.src;
    }
    img.alt = bild.text || betrachter.titel;
    $("betrachter-text").textContent = bild.text ? betrachter.titel + " – " + bild.text : betrachter.titel;
    const mehrere = betrachter.bilder.length > 1;
    $("betrachter-zurueck").hidden = !mehrere;
    $("betrachter-weiter").hidden = !mehrere;
    $("betrachter-zaehler").textContent = mehrere ? zahl(betrachter.index + 1) + " / " + zahl(betrachter.bilder.length) : "";
  }

  function blaettern(schritt) {
    const anzahl = betrachter.bilder.length;
    if (anzahl < 2) return;
    betrachter.index = (betrachter.index + schritt + anzahl) % anzahl;
    zeigeFoto();
  }

  // ---------- Ereignisse ----------

  function bindeEreignisse() {
    document.querySelectorAll("[data-sprache]").forEach((knopf) => {
      knopf.addEventListener("click", () => setzeSprache(knopf.dataset.sprache, true));
    });

    // Suche: Liste bei jedem Tastendruck neu filtern
    const suchfeld = $("suche");
    suchfeld.addEventListener("input", () => {
      suche = suchfeld.value;
      renderSpenden(daten());
    });
    $("suche-leeren").addEventListener("click", () => {
      suchfeld.value = "";
      suche = "";
      renderSpenden(daten());
      suchfeld.focus();
    });
    // Reiter "Suchen": zur Liste springen und gleich ins Suchfeld schreiben
    $("reiter-suchen").addEventListener("click", (ereignis) => {
      ereignis.preventDefault();
      $("spenden").scrollIntoView({ block: "start" });
      suchfeld.focus({ preventScroll: true });
    });

    $("spenden-mehr").addEventListener("click", () => {
      alleSpenden = !alleSpenden;
      renderSpenden(daten());
      if (!alleSpenden) $("spenden").scrollIntoView({ block: "start" });
    });

    $("beitraege").addEventListener("click", (ereignis) => {
      const foto = ereignis.target.closest(".foto");
      if (foto) oeffneFoto(Number(foto.dataset.beitrag), Number(foto.dataset.bild));
    });

    $("link-kopieren").addEventListener("click", async () => {
      const status = $("teilen-status");
      status.textContent = (await kopiere(teilAdresse())) ? t("linkKopiert") : teilAdresse();
      setTimeout(() => { status.textContent = ""; }, 4000);
    });

    document.addEventListener("click", async (ereignis) => {
      const knopf = ereignis.target.closest("[data-kopieren]");
      if (!knopf || !(await kopiere(knopf.dataset.kopieren))) return;
      knopf.textContent = t("kopiert");
      setTimeout(() => { knopf.textContent = t("kopieren"); }, 2500);
    });

    const dialog = $("bildbetrachter");
    const rtl = () => SPRACHEN[sprache].dir === "rtl";
    $("betrachter-zu").addEventListener("click", () => dialog.close());
    // Beim Schließen (auch mit Esc) das Video anhalten, damit es nicht im Hintergrund weiterläuft
    dialog.addEventListener("close", stoppeVideo);
    $("betrachter-zurueck").addEventListener("click", () => blaettern(-1));
    $("betrachter-weiter").addEventListener("click", () => blaettern(1));
    dialog.addEventListener("click", (ereignis) => {
      if (ereignis.target === dialog || ereignis.target.classList.contains("betrachter-flaeche")) dialog.close();
    });
    dialog.addEventListener("keydown", (ereignis) => {
      if (ereignis.key === "ArrowRight") blaettern(rtl() ? -1 : 1);
      if (ereignis.key === "ArrowLeft") blaettern(rtl() ? 1 : -1);
    });

    // Wischen auf dem Handy: in Leserichtung zum nächsten Foto
    let startX = null;
    dialog.addEventListener("touchstart", (ereignis) => { startX = ereignis.touches[0].clientX; }, { passive: true });
    dialog.addEventListener("touchend", (ereignis) => {
      if (startX === null) return;
      const dx = ereignis.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) >= 50) blaettern((dx < 0) !== rtl() ? 1 : -1);
    });
  }

  // ---------- Bewegung ----------

  const RUHIG = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Fotos weich einblenden, sobald sie geladen sind
  function fotosEinblenden() {
    document.querySelectorAll(".foto img:not(.geladen)").forEach((img) => {
      const fertig = () => img.classList.add("geladen");
      if (img.complete) fertig();
      else {
        img.addEventListener("load", fertig, { once: true });
        img.addEventListener("error", fertig, { once: true });
      }
    });
  }

  // Karten gleiten beim Scrollen herein – nur einmal, danach bleiben sie stehen
  let gleitBeobachter = null;
  function kartenGleiten() {
    if (RUHIG || !("IntersectionObserver" in window)) return;
    if (!gleitBeobachter) {
      gleitBeobachter = new IntersectionObserver((eintraege) => {
        eintraege.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("da");
            gleitBeobachter.unobserve(e.target);
          }
        });
      }, { rootMargin: "0px 0px -40px 0px" });
    }
    document.querySelectorAll(".feed > .karte, .projekte > .karte, .beitrag").forEach((el) => {
      if (el.classList.contains("gleiten")) return;
      // Was beim Öffnen schon zu sehen ist, steht sofort da
      const oben = el.getBoundingClientRect().top;
      el.classList.add("gleiten");
      if (oben < window.innerHeight) el.classList.add("da");
      else gleitBeobachter.observe(el);
    });
  }

  // Aktiven Reiter beim Scrollen mitführen
  const REITER_BEREICHE = [
    ["kasse", "#kasse"], ["top-spender", "#kasse"],
    ["spenden", "#spenden"], ["einnahmen", "#spenden"],
    ["projekte", "#projekte"],
    ["spenden-wie", "#teilen"], ["teilen", "#teilen"]
  ];
  function reiterMitfuehren() {
    const leiste = document.querySelector(".reiter");
    const grenze = (leiste ? leiste.offsetHeight : 60) + 24;
    let aktiv = null;
    REITER_BEREICHE.forEach(([id, ziel]) => {
      const el = $(id);
      if (el && !el.hidden && el.getBoundingClientRect().top <= grenze) aktiv = ziel;
    });
    document.querySelectorAll(".reiter-link").forEach((a) => {
      if (a.getAttribute("href") === aktiv) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  let reiterGeplant = false;
  window.addEventListener("scroll", () => {
    if (reiterGeplant) return;
    reiterGeplant = true;
    requestAnimationFrame(() => { reiterGeplant = false; reiterMitfuehren(); });
  }, { passive: true });

  // Nach jedem Neuaufbau (z. B. Sprachwechsel) Fotos und Karten wieder versorgen
  const nachDemAufbau = () => { fotosEinblenden(); kartenGleiten(); reiterMitfuehren(); };

  document.documentElement.classList.add("js");
  bindeEreignisse();
  renderTitelbild();
  setzeSprache(startSprache(), false); // ruft am Ende nachDemAufbau() auf
})();
