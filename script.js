(() => {
  const html = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const verifyBtn = document.getElementById("verify-btn");
  const dontPressBtn = document.getElementById("dont-press-btn");
  const statusText = document.getElementById("status-text");
  const stamp = document.getElementById("stamp");
  const stampDate = document.getElementById("stamp-date");
  const pingBtn = document.getElementById("ping-btn");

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

  // Ownership check
  let verifyTimer = null;
  let verifyCount = 0;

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

  verifyBtn.addEventListener("click", () => {
    if (verifyTimer) {
      window.clearTimeout(verifyTimer);
    }
    verifyCount += 1;
    verifyBtn.disabled = true;
    statusText.textContent = "Ověřuji...";

    verifyTimer = window.setTimeout(() => {
      stampDate.textContent = `OVĚŘENO ${formatCzechDate()}`;
      slamStamp();
      verifyBtn.disabled = false;

      if (verifyCount === 1) {
        statusText.textContent = "Ano, pořád je moje.";
      } else if (verifyCount === 2) {
        statusText.textContent = "Ani za tu vteřinu ji nikdo nekoupil.";
      } else {
        statusText.textContent = `Potvrzeno (${verifyCount}×).`;
      }
    }, 350);
  });

  // "Do not press" gag
  const reactions = [
    { btn: "Říkal jsem nemačkat", log: "Nic nevybuchlo." },
    { btn: "Fakt tu nic není", log: "Pořád jen tahle věta." },
    { btn: "Nakřivit web", log: "Máte hodně volného času, že?" },
    { btn: "Srovnat zpátky", log: "Tak tady to máte křivě.", tilt: true },
    { btn: "Nemačkat", log: "Zase v rovině.", tilt: false },
  ];

  let pressIndex = 0;

  dontPressBtn.addEventListener("click", () => {
    const step = reactions[pressIndex];
    statusText.textContent = step.log;
    dontPressBtn.textContent = step.btn;

    if (step.tilt === true) {
      document.body.classList.add("tilted");
    } else if (step.tilt === false) {
      document.body.classList.remove("tilted");
    }

    pressIndex = (pressIndex + 1) % reactions.length;
  });

  // Ping easter egg
  let pingCount = 0;
  pingBtn.addEventListener("click", () => {
    pingCount += 1;
    const ms = Math.round(performance.now()) % 3;
    pingBtn.textContent = pingCount % 2 === 1 ? `Pong (${ms} ms)` : "Ping?";
    statusText.textContent = "Pong. Backend tu není.";
  });

  console.log("%cmojetestovacidomena.cz", "font-size: 16px; font-weight: bold; color: #d1341f;");
  console.log("Čisté HTML, CSS a pár řádků JS. A ano, pořád je to moje doména.");
})();
