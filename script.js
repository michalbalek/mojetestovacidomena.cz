(() => {
  const html = document.documentElement;
  const sheet = document.getElementById("sheet");
  const domainBtn = document.getElementById("domain-btn");
  const themeToggle = document.getElementById("theme-toggle");
  const heading = document.getElementById("main-heading");
  const lead = document.getElementById("lead");
  const verifyBtn = document.getElementById("verify-btn");
  const dontPressBtn = document.getElementById("dont-press-btn");
  const statusText = document.getElementById("status-text");
  const stamp = document.getElementById("stamp");
  const stampLabel = document.getElementById("stamp-label");
  const stampDate = document.getElementById("stamp-date");
  const footerNote = document.getElementById("footer-note");

  // Theme
  const applyTheme = (theme) => {
    if (theme === "dark") {
      html.setAttribute("data-theme", "dark");
      themeToggle.textContent = "Denní tisk";
      themeToggle.setAttribute("aria-pressed", "true");
    } else {
      html.removeAttribute("data-theme");
      themeToggle.textContent = "Noční šichta";
      themeToggle.setAttribute("aria-pressed", "false");
    }
  };

  if (localStorage.getItem("mtd-theme") === "dark") {
    applyTheme("dark");
  }

  themeToggle.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("mtd-theme", next);
    applyTheme(next);
  });

  // Helpers
  const formatCzechDate = () =>
    new Date().toLocaleDateString("cs-CZ", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

  const slamStamp = () => {
    stamp.classList.remove("is-slamming");
    void stamp.offsetWidth;
    stamp.classList.add("is-slamming");
    window.setTimeout(() => stamp.classList.remove("is-slamming"), 220);
  };

  const shakeSheet = () => {
    sheet.classList.remove("is-shaking");
    void sheet.offsetWidth;
    sheet.classList.add("is-shaking");
    window.setTimeout(() => sheet.classList.remove("is-shaking"), 340);
  };

  // Escalating ownership verifications
  const verifyStages = [
    {
      stamp: "100% MOJE",
      log: "Ano, pořád je moje.",
    },
    {
      stamp: "STÁLE MOJE",
      log: "Ani za tu vteřinu ji nikdo nekoupil.",
    },
    {
      stamp: "FAKT MOJE",
      log: "Zkontrolováno i pod postelí. Pořád moje.",
    },
    {
      stamp: "ANO, MOJE!",
      log: "Volal jsem registrátorovi. Říkal, ať už neotravuju.",
      shake: true,
    },
    {
      stamp: "200% MOJE",
      log: "5× ověřeno! Právě jste odemkl(a) absolutní jistotu.",
      btn: "Ověřit ještě víc",
      headline: "Fakt je to\nmoje doména.",
    },
    {
      stamp: "NEPOCHYBNĚ",
      log: "Teď už ji ověřujete čistě ze sportu, že?",
    },
    {
      stamp: "UŽ DOST",
      log: "Server si šel uvařit kafe. Doména zůstává moje.",
      shake: true,
    },
    {
      stamp: "PŘÍSÁHÁM",
      log: "Kdyby byla cizí, už by tu byl e-shop s matracemi.",
    },
    {
      stamp: "SKORO VIP",
      log: "Ještě jednou a dostanete zlatý certifikát.",
    },
    {
      stamp: "ZLATÁ PEČEŤ",
      log: "10× ověřeno! Jste oficiální vrchní auditor této domény.",
      gold: true,
      lead: "Úředně potvrzeno desetkrát. Teď už tomu musíte věřit.",
      footer: "Vrchní auditor má výjimku: pořád není na prodej.",
      btn: "Auditovat znovu",
    },
    {
      stamp: "POŘÁD MOJE",
      log: "Vy už tu pracujete na plný úvazek, ne?",
    },
    {
      stamp: "NEUNAVNÝ",
      log: "Klidně klikejte dál. Elektřinu platíte vy.",
      shake: true,
    },
    {
      stamp: "TŘINÁCTKA",
      log: "Třinácté ověření. Žádná kletba, doména pořád drží.",
    },
    {
      stamp: "404: KONEC",
      log: "Docházejí mi vtipné hlášky. Doména ale ne.",
      btn: "Ještě jednou?",
    },
    {
      stamp: "MEDAILE [🏅]",
      log: "15×! Tady máte oficiální medaili z čistého Unicode.",
      headline: "Ano, fakt.\nPořád moje.",
      shake: true,
    },
    {
      stamp: "LEGENDÁRNÍ",
      log: "16×! Od teď jste čestný spolumajitel pocitu, že to funguje.",
      btn: "Ověřovat do nekonečna",
    },
  ];

  const bonusVerifyLogs = [
    "Pořád moje. A myš už prosí o dovolenou.",
    "Kontrolováno znovu. Ani teď ji nikdo neukradl.",
    "Stále moje. Jestli čekáte slevový kód, tak tady není.",
    "Potvrzeno. Server už si vás píše do památníčku.",
  ];

  let verifyTimer = null;
  let verifyCount = 0;

  verifyBtn.addEventListener("click", () => {
    if (verifyTimer) {
      window.clearTimeout(verifyTimer);
    }

    verifyCount += 1;
    verifyBtn.disabled = true;
    statusText.textContent = verifyCount >= 6 ? "Zase to kontroluju..." : "Ověřuji...";

    verifyTimer = window.setTimeout(() => {
      verifyBtn.disabled = false;
      stampDate.textContent = `OVĚŘENO ${formatCzechDate()}`;
      slamStamp();

      if (verifyCount <= verifyStages.length) {
        const stage = verifyStages[verifyCount - 1];
        stampLabel.textContent = stage.stamp;
        statusText.textContent = stage.log;

        if (stage.btn) {
          verifyBtn.textContent = stage.btn;
        }
        if (stage.headline) {
          heading.innerHTML = stage.headline.replace("\n", "<br>");
        }
        if (stage.lead) {
          lead.textContent = stage.lead;
        }
        if (stage.footer) {
          footerNote.textContent = stage.footer;
        }
        if (stage.shake) {
          shakeSheet();
        }
        if (stage.gold) {
          stamp.classList.add("is-gold");
          sheet.classList.add("vip-certified");
        }
      } else {
        const bonusLine = bonusVerifyLogs[(verifyCount - verifyStages.length - 1) % bonusVerifyLogs.length];
        stampLabel.textContent = `${verifyCount}× MOJE`;
        statusText.textContent = `Audit č. ${verifyCount}: ${bonusLine}`;
      }
    }, 320);
  });

  // "Do not press" escalating chaos
  const reactions = [
    { btn: "Říkal jsem nemačkat", log: "Nic nevybuchlo. Škoda?" },
    { btn: "Fakt tu nic není", log: "Žádný skrytý ceník ani vyskakovací sleva." },
    { btn: "Nakřivit web", log: "Tímhle tempem prošoupete myš." },
    { btn: "Trochu rozmazat", log: "Tak tady to máte křivě. Spokojenost?", tilt: true },
    { btn: "Zmenšit kartu", log: "Trochu jsem vám zamlžil brýle.", tilt: false, blurry: true },
    { btn: "Otočit vzhůru nohama", log: "Šetříme pixely. Za chvíli z toho bude jen tečka.", blurry: false, tiny: true },
    { btn: "Přehodit zrcadlově", log: "Doufám, že umíte číst hlavou dolů.", tiny: false, upsideDown: true },
    { btn: "Spustit poplach", log: "Zrcadlový režim pro pokročilé.", upsideDown: false, mirrored: true },
    { btn: "Srovnat všechno", log: "POPLACH: Nalezen podezřele zvědavý návštěvník!", mirrored: false, alarm: true },
    { btn: "Nemačkat", log: "Všechno zase v rovině. A teď na to prosím nesahejte.", alarm: false },
  ];

  let pressIndex = 0;

  dontPressBtn.addEventListener("click", () => {
    const step = reactions[pressIndex];
    statusText.textContent = step.log;
    dontPressBtn.textContent = step.btn;

    document.body.classList.toggle("tilted", Boolean(step.tilt));
    sheet.classList.toggle("is-blurry", Boolean(step.blurry));
    sheet.classList.toggle("is-tiny", Boolean(step.tiny));
    sheet.classList.toggle("upside-down", Boolean(step.upsideDown));
    sheet.classList.toggle("is-mirrored", Boolean(step.mirrored));
    sheet.classList.toggle("is-alarm", Boolean(step.alarm));

    pressIndex = (pressIndex + 1) % reactions.length;
  });

  // Easter egg 1: Ticklish stamp
  let stampClicks = 0;
  const stampLines = [
    "Hej, to razítko lechtá.",
    "Razítko dnes pracuje přesčas.",
    "Klikáním na razítko doménu neukradnete.",
  ];
  stamp.addEventListener("click", () => {
    slamStamp();
    statusText.textContent = stampLines[stampClicks % stampLines.length];
    stampClicks += 1;
  });

  // Easter egg 2: Domain badge click
  let domainClicks = 0;
  const domainLines = [
    "DNS: v pohodě. SSL: drží. Majitel: pije kafe.",
    "WHOIS hlásí: pořád moje, nezkoušejte to.",
    "Server běží na dobré vůli a čistém CSS.",
  ];
  domainBtn.addEventListener("click", () => {
    statusText.textContent = domainLines[domainClicks % domainLines.length];
    domainClicks += 1;
  });

  // Easter egg 3: Headline click
  let headClicks = 0;
  const headlines = [
    "Ano, pořád<br>je moje.",
    "Ani zítra<br>nebude vaše.",
    "Ano, je to<br>moje doména.",
  ];
  heading.addEventListener("click", () => {
    heading.innerHTML = headlines[headClicks % headlines.length];
    headClicks += 1;
    statusText.textContent = "Ano, nadpis se fakt nezmění na ‚Prodám levně‘.";
  });

  // Easter egg 4: Secret typed word "moje"
  let keyBuffer = "";
  window.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }
    if (event.key.length === 1) {
      keyBuffer = (keyBuffer + event.key.toLowerCase()).slice(-4);
      if (keyBuffer === "moje") {
        stamp.classList.add("is-gold");
        sheet.classList.add("vip-certified");
        stampLabel.textContent = "TAJNÝ KÓD";
        slamStamp();
        statusText.textContent = "Tajné heslo ‚moje‘ přijato. Doména je nyní chráněna i proti mimozemšťanům.";
      }
    }
  });

  // Easter egg 5: Console helper
  window.jeToMojeDomena = () => "Ano. Pořád. A díky, že koukáte do konzole.";

  console.log("%cmojetestovacidomena.cz", "font-size: 16px; font-weight: bold; color: #d1341f;");
  console.log("Čisté HTML, CSS a JS. Zkuste v konzoli zavolat jeToMojeDomena() nebo na stránce napsat ‚moje‘.");
})();
