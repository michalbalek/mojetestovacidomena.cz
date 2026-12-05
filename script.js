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

  // 20 color themes (default: dark mode, next: light mode, plus 18 more)
  const themes = [
    {
      name: "Tma jak v pytli",
      log: "Výchozí tma. Šetříme oči i noční elektřinu.",
      vars: {
        "--bg": "#111110",
        "--surface": "#181816",
        "--ink": "#ede9df",
        "--ink-muted": "#9a9488",
        "--border": "#ede9df",
        "--border-soft": "rgba(237, 233, 223, 0.18)",
        "--accent": "#ef4d36",
        "--gold": "#e0b341",
        "--status-ok": "#46b56f",
        "--btn-bg": "#ede9df",
        "--btn-ink": "#111110",
        "--log-bg": "#1f1f1c",
      },
    },
    {
      name: "Oslnění v 6 ráno",
      log: "Světlý režim. Omlouvám se vašim zorničkám.",
      vars: {
        "--bg": "#f2eee5",
        "--surface": "#fbf9f4",
        "--ink": "#161615",
        "--ink-muted": "#5c5952",
        "--border": "#161615",
        "--border-soft": "rgba(22, 22, 21, 0.16)",
        "--accent": "#d1341f",
        "--gold": "#b8860b",
        "--status-ok": "#1b6b3a",
        "--btn-bg": "#161615",
        "--btn-ink": "#fbf9f4",
        "--log-bg": "#efeae0",
      },
    },
    {
      name: "Modrá smrt (BSOD)",
      log: "Nic nespadlo. Jen nostalgie po Windows 98.",
      vars: {
        "--bg": "#002299",
        "--surface": "#0030c8",
        "--ink": "#ffffff",
        "--ink-muted": "#c2d4ff",
        "--border": "#ffffff",
        "--border-soft": "rgba(255, 255, 255, 0.25)",
        "--accent": "#ffe600",
        "--gold": "#ffe600",
        "--status-ok": "#7cffb2",
        "--btn-bg": "#ffffff",
        "--btn-ink": "#002299",
        "--log-bg": "#0026a8",
      },
    },
    {
      name: "Matrix z roku 1999",
      log: "Jste v Matrixu. Pořád je to moje doména.",
      vars: {
        "--bg": "#050f07",
        "--surface": "#091b0c",
        "--ink": "#5cff7a",
        "--ink-muted": "#3aa64f",
        "--border": "#5cff7a",
        "--border-soft": "rgba(92, 255, 122, 0.22)",
        "--accent": "#b8ff9e",
        "--gold": "#e4ff66",
        "--status-ok": "#5cff7a",
        "--btn-bg": "#5cff7a",
        "--btn-ink": "#050f07",
        "--log-bg": "#061409",
      },
    },
    {
      name: "Jantarový terminál",
      log: "Rok 1983 volal. Chce svůj monitor zpátky.",
      vars: {
        "--bg": "#120b03",
        "--surface": "#1c1206",
        "--ink": "#ffb347",
        "--ink-muted": "#b87a28",
        "--border": "#ffb347",
        "--border-soft": "rgba(255, 179, 71, 0.22)",
        "--accent": "#ffd275",
        "--gold": "#ffe599",
        "--status-ok": "#90be6d",
        "--btn-bg": "#ffb347",
        "--btn-ink": "#120b03",
        "--log-bg": "#150d04",
      },
    },
    {
      name: "Pondělní espresso",
      log: "Silné kafe bez cukru a bez zbytečného JavaScriptu.",
      vars: {
        "--bg": "#1a1310",
        "--surface": "#251b16",
        "--ink": "#f2e5d5",
        "--ink-muted": "#ad9884",
        "--border": "#e5cdb4",
        "--border-soft": "rgba(229, 205, 180, 0.2)",
        "--accent": "#df8444",
        "--gold": "#e9b44c",
        "--status-ok": "#6ab06e",
        "--btn-bg": "#f2e5d5",
        "--btn-ink": "#1a1310",
        "--log-bg": "#1e1512",
      },
    },
    {
      name: "Rozlité matcha",
      log: "Zdravý životní styl. Aspoň v prohlížeči.",
      vars: {
        "--bg": "#e1ecdc",
        "--surface": "#f3f8f0",
        "--ink": "#162b1b",
        "--ink-muted": "#4b6750",
        "--border": "#162b1b",
        "--border-soft": "rgba(22, 43, 27, 0.18)",
        "--accent": "#2d7a36",
        "--gold": "#a87e0c",
        "--status-ok": "#2d7a36",
        "--btn-bg": "#162b1b",
        "--btn-ink": "#f3f8f0",
        "--log-bg": "#e6efe1",
      },
    },
    {
      name: "Účtenka ze sámošky",
      log: "Mezisoučet: 0 Kč. Rohlíky došly, doména zůstává.",
      vars: {
        "--bg": "#e8eaec",
        "--surface": "#fcfcfc",
        "--ink": "#202428",
        "--ink-muted": "#616870",
        "--border": "#202428",
        "--border-soft": "rgba(32, 36, 40, 0.18)",
        "--accent": "#c82333",
        "--gold": "#a87900",
        "--status-ok": "#1e7e34",
        "--btn-bg": "#202428",
        "--btn-ink": "#fcfcfc",
        "--log-bg": "#f1f2f4",
      },
    },
    {
      name: "Žlutý lepík",
      log: "Nalepeno na monitor, abyste nezapomněli, čí to je.",
      vars: {
        "--bg": "#f7ea8b",
        "--surface": "#fff4a8",
        "--ink": "#1b190c",
        "--ink-muted": "#5c562c",
        "--border": "#1b190c",
        "--border-soft": "rgba(27, 25, 12, 0.18)",
        "--accent": "#c92a2a",
        "--gold": "#9a6700",
        "--status-ok": "#1e7035",
        "--btn-bg": "#1b190c",
        "--btn-ink": "#fff4a8",
        "--log-bg": "#f5e784",
      },
    },
    {
      name: "Jahodová žvýkačka",
      log: "Trochu cukru do toho suchého úřadování.",
      vars: {
        "--bg": "#ffd9e6",
        "--surface": "#fff1f6",
        "--ink": "#380d1e",
        "--ink-muted": "#7d3d56",
        "--border": "#380d1e",
        "--border-soft": "rgba(56, 13, 30, 0.18)",
        "--accent": "#d61f69",
        "--gold": "#a86b00",
        "--status-ok": "#1d7a47",
        "--btn-bg": "#380d1e",
        "--btn-ink": "#fff1f6",
        "--log-bg": "#ffe4ee",
      },
    },
    {
      name: "Půlnoční fialka",
      log: "Fialová, ale bez korporátního kýče.",
      vars: {
        "--bg": "#150f24",
        "--surface": "#201736",
        "--ink": "#efe8ff",
        "--ink-muted": "#a596c9",
        "--border": "#e1d4ff",
        "--border-soft": "rgba(225, 212, 255, 0.2)",
        "--accent": "#ff6b8b",
        "--gold": "#f4c55b",
        "--status-ok": "#5ce09e",
        "--btn-bg": "#efe8ff",
        "--btn-ink": "#150f24",
        "--log-bg": "#19122b",
      },
    },
    {
      name: "Požární poplach",
      log: "Klid, nic nehoří. Jen testujeme vaši odvahu.",
      vars: {
        "--bg": "#9e1414",
        "--surface": "#bf1b1b",
        "--ink": "#ffffff",
        "--ink-muted": "#ffd0d0",
        "--border": "#ffffff",
        "--border-soft": "rgba(255, 255, 255, 0.24)",
        "--accent": "#ffea38",
        "--gold": "#ffea38",
        "--status-ok": "#9effa9",
        "--btn-bg": "#ffffff",
        "--btn-ink": "#9e1414",
        "--log-bg": "#a81616",
      },
    },
    {
      name: "Listopadová mlha",
      log: "Šedivo jako venku, ale DNS pořád drží.",
      vars: {
        "--bg": "#d6dde6",
        "--surface": "#edf1f5",
        "--ink": "#18222d",
        "--ink-muted": "#4f5f70",
        "--border": "#18222d",
        "--border-soft": "rgba(24, 34, 45, 0.18)",
        "--accent": "#1d4ed8",
        "--gold": "#a87900",
        "--status-ok": "#157a49",
        "--btn-bg": "#18222d",
        "--btn-ink": "#edf1f5",
        "--log-bg": "#e0e6ee",
      },
    },
    {
      name: "Šmoulí zmrzlina",
      log: "Trochu dětská, ale překvapivě čitelná.",
      vars: {
        "--bg": "#d3f0ff",
        "--surface": "#effaff",
        "--ink": "#092544",
        "--ink-muted": "#3a5e82",
        "--border": "#092544",
        "--border-soft": "rgba(9, 37, 68, 0.18)",
        "--accent": "#0284c7",
        "--gold": "#b4690e",
        "--status-ok": "#0f7a55",
        "--btn-bg": "#092544",
        "--btn-ink": "#effaff",
        "--log-bg": "#dff4ff",
      },
    },
    {
      name: "Kancelářský šanon",
      log: "Založeno v archivu mezi fakturami z roku 2019.",
      vars: {
        "--bg": "#d5c0a1",
        "--surface": "#e8dac3",
        "--ink": "#291e14",
        "--ink-muted": "#665240",
        "--border": "#291e14",
        "--border-soft": "rgba(41, 30, 20, 0.18)",
        "--accent": "#b32419",
        "--gold": "#8c6200",
        "--status-ok": "#256835",
        "--btn-bg": "#291e14",
        "--btn-ink": "#e8dac3",
        "--log-bg": "#decbb0",
      },
    },
    {
      name: "Krvavý pomeranč",
      log: "Citrusová energie pro pozdní noční nasazení.",
      vars: {
        "--bg": "#160d0a",
        "--surface": "#241510",
        "--ink": "#ffe8dc",
        "--ink-muted": "#c29988",
        "--border": "#ffd2bc",
        "--border-soft": "rgba(255, 210, 188, 0.2)",
        "--accent": "#ff6229",
        "--gold": "#ffbe42",
        "--status-ok": "#5ad185",
        "--btn-bg": "#ffe8dc",
        "--btn-ink": "#160d0a",
        "--log-bg": "#1b100c",
      },
    },
    {
      name: "Banánová republika",
      log: "Nepřehlédnutelné. Stejně jako tahle doména.",
      vars: {
        "--bg": "#f2cf3f",
        "--surface": "#fae16b",
        "--ink": "#141208",
        "--ink-muted": "#524a1b",
        "--border": "#141208",
        "--border-soft": "rgba(20, 18, 8, 0.18)",
        "--accent": "#b91c1c",
        "--gold": "#7d5100",
        "--status-ok": "#166534",
        "--btn-bg": "#141208",
        "--btn-ink": "#fae16b",
        "--log-bg": "#f5d751",
      },
    },
    {
      name: "Hlídka v ponorce",
      log: "Hloubka 400 metrů. Periskop hlásí: pořád moje.",
      vars: {
        "--bg": "#08191c",
        "--surface": "#0e272c",
        "--ink": "#daf4df",
        "--ink-muted": "#87b0a7",
        "--border": "#bce8d6",
        "--border-soft": "rgba(188, 232, 214, 0.2)",
        "--accent": "#ff6b6b",
        "--gold": "#f4c95d",
        "--status-ok": "#52d69a",
        "--btn-bg": "#daf4df",
        "--btn-ink": "#08191c",
        "--log-bg": "#0b1f23",
      },
    },
    {
      name: "Němý film 1924",
      log: "Žádné odstíny šedi. Čistý kontrast.",
      vars: {
        "--bg": "#000000",
        "--surface": "#000000",
        "--ink": "#ffffff",
        "--ink-muted": "#c8c8c8",
        "--border": "#ffffff",
        "--border-soft": "rgba(255, 255, 255, 0.3)",
        "--accent": "#ffffff",
        "--gold": "#ffffff",
        "--status-ok": "#ffffff",
        "--btn-bg": "#ffffff",
        "--btn-ink": "#000000",
        "--log-bg": "#0f0f0f",
      },
    },
    {
      name: "Inženýrská modř",
      log: "Technický výkres domény v měřítku 1:1.",
      vars: {
        "--bg": "#0c2b52",
        "--surface": "#123a6b",
        "--ink": "#eef6ff",
        "--ink-muted": "#a7c4e8",
        "--border": "#eef6ff",
        "--border-soft": "rgba(238, 246, 255, 0.24)",
        "--accent": "#ffd166",
        "--gold": "#ffd166",
        "--status-ok": "#6ee7b7",
        "--btn-bg": "#eef6ff",
        "--btn-ink": "#0c2b52",
        "--log-bg": "#0d315c",
      },
    },
  ];

  let themeIndex = 0;
  const savedIndex = Number.parseInt(localStorage.getItem("mtd-theme-idx") || "", 10);
  if (!Number.isNaN(savedIndex) && savedIndex >= 0 && savedIndex < themes.length) {
    themeIndex = savedIndex;
  }

  const applyTheme = (idx, announce = false) => {
    const theme = themes[idx];
    Object.entries(theme.vars).forEach(([key, value]) => {
      html.style.setProperty(key, value);
    });
    themeToggle.textContent = `${theme.name} · ${idx + 1}/${themes.length}`;
    if (announce) {
      statusText.textContent = `Režim „${theme.name}“: ${theme.log}`;
    }
  };

  applyTheme(themeIndex, false);

  themeToggle.addEventListener("click", () => {
    themeIndex = (themeIndex + 1) % themes.length;
    localStorage.setItem("mtd-theme-idx", String(themeIndex));
    applyTheme(themeIndex, true);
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
