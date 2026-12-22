/* =====================================================================
   QAIDY – DATEN DER WEBSEITE
   ---------------------------------------------------------------------
   Nur diese Datei musst du bearbeiten, damit die Seite aktuell bleibt.

   • Neue Spende:   eine Zeile im Bereich "spenden" kopieren und ändern.
   • Neues Projekt: einen Block im Bereich "projekte" kopieren und ändern.
   • Ausgaben kommen NICHT auf die Webseite – die bleiben in der
     Buchhaltung auf dem PC.
   • Fotos:         in den Ordner "bilder" legen und hier mit Namen eintragen.

   Regeln, damit nichts kaputtgeht:
   • Datum immer so:          "2026-11-03"   (Jahr-Monat-Tag)
   • Beträge ohne Punkte:     250000   statt 250.000
   • Kommazahlen mit Punkt:   12.5     statt 12,5
   • Text immer in "Anführungszeichen", nach jedem Eintrag ein Komma.
   • Namen nur zeigen, wenn die Person einverstanden ist –
     sonst  anonym: true  eintragen.
   ===================================================================== */

window.QAIDY_DATEN = {

  einstellungen: {
    // Adresse der Webseite – wird beim Teilen auf WhatsApp/Facebook benutzt.
    adresse: "https://qaidy.de/",

    // Großes Foto ganz oben (wie das Titelbild bei Facebook), aus dem Ordner "bilder".
    // Am besten ein Querformat-Foto. Leer lassen ("") = gemalte Berge statt Foto.
    titelbild: "bilder/karajal.jpg",

    // So viele der größten Spender stehen oben auf der Seite. 0 = ausblenden.
    topSpender: 10,

    // Diese Währung steht oben zuerst: "USD", "IQD" oder "EUR".
    // Die Summen werden je Währung genau gezeigt, nichts wird umgerechnet.
    hauptwaehrung: "USD",

    // Wechselkurse: So viel ist 1 US-Dollar wert.
    // Werden NICHT angezeigt – nur für die Reihenfolge bei „Die größten Spender“,
    // wenn Leute in verschiedenen Währungen gespendet haben.
    kurse: {
      USD: 1,
      IQD: 1310,
      EUR: 0.86
    },

    // Datum für „Zuletzt aktualisiert“, wenn die Einträge selbst kein Datum haben.
    aktualisiert: "2026-12-22",

    // WhatsApp-Nummer für Fragen: mit Ländervorwahl, ohne + und ohne Leerzeichen,
    // z. B. "4917612345678". Leer lassen = kein WhatsApp-Knopf.
    whatsapp: "",

    // Spendenkonto – leer lassen, solange es noch keins gibt.
    spendenkonto: {
      inhaber: "",
      iban: "",
      bic: "",
      paypal: ""        // z. B. "https://paypal.me/deinname"
    },

    // true = Vorschau mit Beispieldaten, solange unten noch nichts eingetragen ist.
    // Sobald die erste echte Spende oder das erste Projekt drinsteht, verschwinden die Beispiele.
    beispieldaten: true
  },

  // -------------------------------------------------------------------
  // JEDE neue Spende bekommt den Monat, in dem sie eingegangen ist: datum: "2026-12"
  // (ein genauer Tag geht auch: datum: "2026-12-22").
  // SPENDEN – Spenden mit Datum sortiert die Seite nach Datum (neueste zuerst).
  // Spenden OHNE Datum erscheinen genau in der Reihenfolge wie hier:
  // darum jede NEUE Liste ganz oben eintragen, dann steht sie auf der Seite oben.
  // waehrung: "USD", "IQD" oder "EUR"
  // -------------------------------------------------------------------
  spenden: [
    // Muster:
    // { datum: "2026-11-01", name: "أحمد", betrag: 100, waehrung: "USD" },
    // { datum: "2026-11-03", name: "Layla", betrag: 50, waehrung: "EUR", notiz: "Für den Weg" },
    // Bei den älteren Listen ist der Monat nicht bekannt – darum steht dort keiner.

    // ---- Liste Dezember 2026, Nr. 1–20 ----
    // Nr. 13, 16, 17 und 18 stehen mit gleichem Betrag schon in der Dinar-Liste – offen, ob es neue Monatsbeiträge sind.
    { datum: "2026-12", name: "شرف سعيد", betrag: 100, waehrung: "EUR" },   // Dez. Nr. 1
    { datum: "2026-12", name: "جاسم زيدو", betrag: 100, waehrung: "EUR" },   // Dez. Nr. 2
    { datum: "2026-12", name: "خلات عيدو", betrag: 100, waehrung: "EUR" },   // Dez. Nr. 3
    { datum: "2026-12", name: "شوكت كورو", betrag: 100, waehrung: "EUR" },   // Dez. Nr. 4
    { datum: "2026-12", name: "صالح نرمو", betrag: 100, waehrung: "EUR" },   // Dez. Nr. 5
    { datum: "2026-12", name: "عيسى درويش", betrag: 50, waehrung: "EUR" },   // Dez. Nr. 6
    { datum: "2026-12", name: "سمير درويش", betrag: 50, waehrung: "EUR" },   // Dez. Nr. 7
    { datum: "2026-12", name: "سلو يونس", betrag: 50, waehrung: "EUR" },   // Dez. Nr. 8
    { datum: "2026-12", name: "بديع جميل", betrag: 100, waehrung: "EUR" },   // Dez. Nr. 9
    { datum: "2026-12", name: "طارق جميل", betrag: 100, waehrung: "EUR" },   // Dez. Nr. 10
    { datum: "2026-12", name: "عادل جميل", betrag: 50, waehrung: "EUR" },   // Dez. Nr. 11
    { datum: "2026-12", name: "عزت فرحان", betrag: 50, waehrung: "EUR" },   // Dez. Nr. 12
    { datum: "2026-12", name: "رشو قاسم", betrag: 150000, waehrung: "IQD" },   // Dez. Nr. 14
    { datum: "2026-12", name: "زهير حجي عيدو", betrag: 100000, waehrung: "IQD" },   // Dez. Nr. 15
    { datum: "2026-12", name: "صديق خمو", betrag: 30000, waehrung: "IQD" },   // Dez. Nr. 19
    { datum: "2026-12", name: "دلگش جانگير", betrag: 30000, waehrung: "IQD" },   // Dez. Nr. 20

    // ---- Neue Liste „خێرا خەلکێ گوندێ سینا“ (Spenden der Leute aus dem Dorf Sina), Nr. 1–20 ----
    // Zwei weitere Listen mit demselben Titel waren schon komplett erfasst und sind NICHT nochmal eingetragen.
    { name: "زهير عيدو مراد", betrag: 100, waehrung: "EUR" },   // Sina Nr. 1
    { name: "عارف كورو", betrag: 100, waehrung: "EUR" },   // Sina Nr. 2
    { name: "نوري مصطو", betrag: 100, waehrung: "EUR" },   // Sina Nr. 3
    { name: "حجي شيخ ناصر", betrag: 100, waehrung: "EUR" },   // Sina Nr. 4
    { name: "صالح مراد", betrag: 100, waehrung: "EUR" },   // Sina Nr. 5
    { name: "انور كمال خمو", betrag: 100, waehrung: "EUR" },   // Sina Nr. 6
    { name: "مزگين شكري", betrag: 100, waehrung: "EUR" },   // Sina Nr. 7
    { name: "حميد عمر وإخوانه", betrag: 200, waehrung: "EUR" },   // Sina Nr. 8
    { name: "ديار فرحان سليمان", betrag: 100, waehrung: "EUR" },   // Sina Nr. 9
    { name: "سليم سمو عبو", betrag: 50, waehrung: "EUR" },   // Sina Nr. 10
    { name: "دخيل مشور عبو", betrag: 50, waehrung: "EUR" },   // Sina Nr. 11
    { name: "سلام محمود اوصمان", betrag: 50, waehrung: "EUR" },   // Sina Nr. 12
    { name: "اسكندر سمو عبو", betrag: 50, waehrung: "EUR" },   // Sina Nr. 13
    { name: "سينو طيار اودي", betrag: 50, waehrung: "EUR" },   // Sina Nr. 14
    { name: "آرام عيدان يوسف", betrag: 50, waehrung: "EUR" },   // Sina Nr. 15
    { name: "سلام موسو نعمو", betrag: 50, waehrung: "EUR" },   // Sina Nr. 16
    { name: "صباح سالم جيجو", betrag: 50, waehrung: "EUR" },   // Sina Nr. 17
    { name: "هاني فايق داود", betrag: 50, waehrung: "EUR" },   // Sina Nr. 18
    { name: "انور نجمان فرخي", betrag: 50, waehrung: "EUR" },   // Sina Nr. 19
    { name: "مشكو ابو خلف", betrag: 50, waehrung: "EUR" },   // Sina Nr. 20

    // ---- Euro-Liste (Nr. 1–53, Nr. 41 steht zweimal) ----
    { name: "كريم ميرزا حسين", betrag: 100, waehrung: "EUR" },   // Nr. 1
    { name: "سمكو ميرزا حسين", betrag: 100, waehrung: "EUR" },   // Nr. 2
    { name: "جوزل بشير", betrag: 180, waehrung: "EUR" },   // Nr. 3
    { name: "عزو إبراهيم بيبو", betrag: 60, waehrung: "EUR" },   // Nr. 4
    { name: "عادل إبراهيم بيبو", betrag: 60, waehrung: "EUR" },   // Nr. 5
    { name: "داخواز إبراهيم", betrag: 60, waehrung: "EUR" },   // Nr. 6
    { name: "أياز إبراهيم", betrag: 60, waehrung: "EUR" },   // Nr. 7
    { name: "قيس إبراهيم", betrag: 60, waehrung: "EUR" },   // Nr. 8
    { name: "سكفان سمو بيبو", betrag: 60, waehrung: "EUR" },   // Nr. 9
    { name: "أسعد يوسف بيبو", betrag: 60, waehrung: "EUR" },   // Nr. 10
    { name: "أكرم چيچو درويش", betrag: 60, waehrung: "EUR" },   // Nr. 11
    { name: "سليم نجيم", betrag: 60, waehrung: "EUR" },   // Nr. 12
    { name: "نزار سليمان عزو", betrag: 100, waehrung: "EUR" },   // Nr. 13
    { name: "فيصل مراد إبراهيم", betrag: 100, waehrung: "EUR" },   // Nr. 14
    { name: "عزت جلال علي", betrag: 100, waehrung: "EUR" },   // Nr. 15
    { name: "مردان علي خديدا", betrag: 100, waehrung: "EUR" },   // Nr. 16
    { name: "فاضل خديدا يزدين", betrag: 100, waehrung: "EUR" },   // Nr. 17
    { name: "رياض بشير خليل", betrag: 100, waehrung: "EUR" },   // Nr. 18
    { name: "حمدي جوقي عيدو", betrag: 100, waehrung: "EUR" },   // Nr. 19
    { name: "زياد خلات يزدين", betrag: 100, waehrung: "EUR" },   // Nr. 20
    { name: "فهمي علي جولو", betrag: 100, waehrung: "EUR" },   // Nr. 21
    { name: "عجيل ناصر", betrag: 100, waehrung: "EUR" },   // Nr. 22
    { name: "جهاد عجيل", betrag: 50, waehrung: "EUR" },   // Nr. 23
    { name: "عصام جوقي", betrag: 50, waehrung: "EUR" },   // Nr. 24
    { name: "أمجد صبري", betrag: 50, waehrung: "EUR" },   // Nr. 25
    { name: "شوكت علي جولو", betrag: 50, waehrung: "EUR" },   // Nr. 26
    { name: "بهزاد حازم جميل", betrag: 50, waehrung: "EUR" },   // Nr. 27
    { name: "إبراهيم خلف حيدر", betrag: 50, waehrung: "EUR" },   // Nr. 28
    { name: "إدريس يوسف رشيد", betrag: 50, waehrung: "EUR" },   // Nr. 29
    { name: "عايد سليمان عزو", betrag: 50, waehrung: "EUR" },   // Nr. 30
    { name: "جكدار كريت ناصر", betrag: 50, waehrung: "EUR" },   // Nr. 31
    { name: "صباح نجمان فخري", betrag: 50, waehrung: "EUR" },   // Nr. 32
    { name: "آلان سليمان خضر", betrag: 50, waehrung: "EUR" },   // Nr. 33
    { name: "زردشت خديدا فخري", betrag: 50, waehrung: "EUR" },   // Nr. 34
    { name: "سعدي فارس سلو", betrag: 50, waehrung: "EUR" },   // Nr. 35
    { name: "جبار بيبو نعمو", betrag: 50, waehrung: "EUR" },   // Nr. 36
    { name: "شرف سعيد مشكو", betrag: 50, waehrung: "EUR" },   // Nr. 37
    { name: "كاميران مراد", betrag: 100, waehrung: "EUR" },   // Nr. 38
    { name: "زيدان خديدا يزدين", betrag: 50, waehrung: "EUR" },   // Nr. 39
    { name: "فرج سليمان", betrag: 50, waehrung: "EUR" },   // Nr. 40
    { name: "محمود حيدر", betrag: 100, waehrung: "EUR" },   // Nr. 41 (أ)
    { name: "زبير جمال", betrag: 50, waehrung: "EUR" },   // Nr. 41 (ب)
    { name: "سعدي عزو", betrag: 100, waehrung: "EUR" },   // Nr. 42
    { name: "خطوبة بنت شرف السعيد", betrag: 100, waehrung: "EUR" },   // Nr. 43
    { name: "شيرزاد حازم جميل", betrag: 100, waehrung: "EUR" },   // Nr. 44
    { name: "غانم علي إبراهيم", betrag: 100, waehrung: "EUR" },   // Nr. 45
    { name: "أكرم خيرو زيدو", betrag: 50, waehrung: "EUR" },   // Nr. 46
    { name: "صباح كندي حمو", betrag: 50, waehrung: "EUR" },   // Nr. 47
    { name: "ريباز حمو كندي", betrag: 50, waehrung: "EUR" },   // Nr. 48
    { name: "ماجد خلو حمو", betrag: 50, waehrung: "EUR" },   // Nr. 49
    { name: "أمين سيسو حمو", betrag: 50, waehrung: "EUR" },   // Nr. 50
    { name: "نذير عبو سليم", betrag: 100, waehrung: "EUR" },   // Nr. 51
    { name: "محسن سعيد", betrag: 100, waehrung: "EUR" },   // Nr. 52
    { name: "باسم خمو", betrag: 50, waehrung: "EUR" },   // Nr. 53

    // ---- Dollar-Liste ----
    { name: "عصمت سعيد فخري وإخوانه", betrag: 200, waehrung: "USD" },   // Nr. 1
    { name: "خالد نجم حسين", betrag: 200, waehrung: "USD" },   // Nr. 2

    // ---- Dinar-Liste ----
    { name: "سيدا قادر خليل", betrag: 30000, waehrung: "IQD", notiz: { ar: "اشتراك لمدة ستة أشهر", de: "Beitrag für 6 Monate", ku: "بەشداری بۆ شەش هەیڤان", en: "Contribution for 6 months" } },   // Nr. 1
    { name: "حمزة نرمو", betrag: 30000, waehrung: "IQD", notiz: { ar: "اشتراك لمدة ستة أشهر", de: "Beitrag für 6 Monate", ku: "بەشداری بۆ شەش هەیڤان", en: "Contribution for 6 months" } },   // Nr. 2
    { name: "حسو حازم جميل", betrag: 30000, waehrung: "IQD", notiz: { ar: "اشتراك لمدة ستة أشهر", de: "Beitrag für 6 Monate", ku: "بەشداری بۆ شەش هەیڤان", en: "Contribution for 6 months" } },   // Nr. 3
    { name: "عيسى درويش", betrag: 30000, waehrung: "IQD", notiz: { ar: "اشتراك لمدة ستة أشهر", de: "Beitrag für 6 Monate", ku: "بەشداری بۆ شەش هەیڤان", en: "Contribution for 6 months" } },   // Nr. 4
    { name: "فرهاد كريم كجان", betrag: 150000, waehrung: "IQD" },   // Nr. 5
    { name: "حميد خمو درويش", betrag: 30000, waehrung: "IQD", notiz: { ar: "اشتراك لمدة ستة أشهر", de: "Beitrag für 6 Monate", ku: "بەشداری بۆ شەش هەیڤان", en: "Contribution for 6 months" } },   // Nr. 6
    { name: "ماجد حسن عرب", betrag: 30000, waehrung: "IQD", notiz: { ar: "اشتراك لمدة ستة أشهر", de: "Beitrag für 6 Monate", ku: "بەشداری بۆ شەش هەیڤان", en: "Contribution for 6 months" } },   // Nr. 7
    { name: "خالد جندي سليم", betrag: 100000, waehrung: "IQD", notiz: { ar: "اشتراك لمدة ستة أشهر", de: "Beitrag für 6 Monate", ku: "بەشداری بۆ شەش هەیڤان", en: "Contribution for 6 months" } },   // Nr. 8
    { name: "شيرزاد إلياس چيچو", betrag: 150000, waehrung: "IQD", notiz: { ar: "اشتراك لمدة ستة أشهر", de: "Beitrag für 6 Monate", ku: "بەشداری بۆ شەش هەیڤان", en: "Contribution for 6 months" } },   // Nr. 9
    { name: "أبو خيري فلاح أستاذ قادر", betrag: 45000, waehrung: "IQD" },   // Nr. 10
    { name: "حسن علي", betrag: 60000, waehrung: "IQD", notiz: { ar: "بمناسبة خطوبة ابنه", de: "Zur Verlobung seines Sohnes", ku: "بۆ دەزگیرانیا کورێ وی", en: "For his son's engagement" } },   // Nr. 11
    // Nr. 12 und 13 („فطو يوم الأربعاء“) stehen unten bei den weiteren Einnahmen
  ],

  // -------------------------------------------------------------------
  // WEITERE EINNAHMEN – Geld, das KEINE Spende ist (z. B. Weide, Wechselgewinn).
  // Wird getrennt gezeigt und NICHT zur Spendensumme gezählt.
  // Euro/Dollar, die später in Dinar gewechselt werden, hier NICHT nochmal
  // eintragen – sonst wäre das Geld doppelt gezählt. Nur den Gewinn eintragen.
  // -------------------------------------------------------------------
  einnahmen: [
    { titel: "بابير ساكو", betrag: 6000000, waehrung: "IQD", notiz: { ar: "مقابل مرعى القرية", de: "Für die Dorfweide", ku: "بەرامبەر چەرێ گوندی", en: "For the village pasture" } },
    { titel: "خديدا قطو", betrag: 2000000, waehrung: "IQD", notiz: { ar: "مقابل مرعى القرية", de: "Für die Dorfweide", ku: "بەرامبەر چەرێ گوندی", en: "For the village pasture" } },
    {
      titel: { ar: "ربح صرف العملة", de: "Wechselgewinn", ku: "قازانجا گوهۆڕینا دراڤی", en: "Currency exchange gain" },
      betrag: 350000, waehrung: "IQD",
      notiz: { ar: "صرف ٢٥ ورقة من فئة ١٠٠ دولار", de: "25 Hundert-Dollar-Scheine gewechselt", ku: "گوهۆڕینا ٢٥ پەڕێن ١٠٠ دۆلاری", en: "Exchanged 25 hundred-dollar bills" }
    },
    // aus der Dinar-Liste (Nr. 12 und 13) hierher verschoben
    { titel: "فطو يوم الأربعاء", betrag: 81000, waehrung: "IQD" },
    { titel: "فطو يوم الأربعاء", betrag: 7500, waehrung: "IQD" },
  ],

  // -------------------------------------------------------------------
  // ARBEITEN UND PROJEKTE – was gemacht wurde, am besten mit Fotos.
  // Ohne Beträge: Die Seite zeigt keine Ausgaben.
  // Text in einer Sprache:       titel: "Weg repariert"
  // oder in mehreren Sprachen:   titel: { ar: "...", de: "...", ku: "...", en: "..." }
  // -------------------------------------------------------------------
  projekte: [
    {
      datum: "2026-12-18",
      titel: {
        ar: "بناء الطريق والجدران الحجرية وعبّارة الماء والمقاعد",
        de: "Weg, Steinmauern, Wasserdurchlass und Sitzplätze gebaut",
        ku: "ئاڤاکرنا رێکێ، دیوارێن بەری، بۆریێن ئاڤێ و جهێن رونشتنێ",
        en: "Built the path, stone walls, a water culvert and seating"
      },
      text: {
        ar: "بفضل تبرعاتكم بُني طريق بجدران من الحجر، ووُضعت أنابيب تحت الطريق ليجري فيها الماء. وبُني أيضاً حوالي ١٥٠ مقعداً للرجال و١٥٠ مقعداً للنساء.",
        de: "Mit euren Spenden wurde ein Weg mit Steinmauern gebaut. Unter dem Weg liegen jetzt Rohre, durch die das Wasser abfließt. Außerdem wurden ungefähr 150 Sitzplätze für Männer und 150 Sitzplätze für Frauen gebaut.",
        ku: "ب سایا بەخشینێن هەوە رێکەک ب دیوارێن بەری هاتە ئاڤاکرن، و بۆری ل بن رێکێ هاتنە دانان دا ئاڤ تێدا بچیت. هەروەسا نێزیکی ١٥٠ جهێن رونشتنێ بۆ زەلامان و ١٥٠ جهێن رونشتنێ بۆ ئافرەتان هاتنە ئاڤاکرن.",
        en: "Thanks to your donations a path with stone walls was built, with pipes underneath so the water can drain away. About 150 seats for men and 150 seats for women were also built."
      },
      bilder: [
        // Die drei neuesten Fotos zuerst
        "bilder/projekte/foto-8.jpg", "bilder/projekte/foto-9.jpg", "bilder/projekte/foto-10.jpg",
        "bilder/projekte/foto-1.jpg", "bilder/projekte/foto-2.jpg", "bilder/projekte/foto-3.jpg",
        "bilder/projekte/foto-4.jpg", "bilder/projekte/foto-5.jpg", "bilder/projekte/foto-6.jpg",
        "bilder/projekte/foto-7.jpg"
      ]
    },
    {
      datum: "2026-12-18",
      titel: { ar: "فيديوهات من مكان العمل", de: "Videos von der Baustelle", ku: "ڤیدیۆ ژ جهێ کاری", en: "Videos from the building site" },
      text: { ar: "اضغط على الفيديو لتشغيله.", de: "Zum Abspielen auf ein Video tippen.", ku: "بۆ لێدانێ ل سەر ڤیدیۆیەکێ بدە.", en: "Tap a video to play it." },
      // Videos werden genauso eingetragen wie Fotos – die Seite erkennt sie an der Endung .mp4
      bilder: [
        "bilder/projekte/video-1.mp4", "bilder/projekte/video-2.mp4", "bilder/projekte/video-3.mp4",
        "bilder/projekte/video-4.mp4", "bilder/projekte/video-5.mp4"
      ]
    },

    // Muster für ein weiteres Projekt:
    // {
    //   datum: "2026-10-20",
    //   titel: { ar: "تصليح الطريق إلى الجبل", de: "Weg zum Karajal-Berg ausgebessert" },
    //   text: { ar: "اشترينا الحصى والإسمنت.", de: "Schotter und Zement gekauft." },
    //   bilder: ["bilder/weg-vorher.jpg", "bilder/weg-nachher.jpg"]
    // },
  ]
};
