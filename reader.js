(() => {
  "use strict";
  const doc = JSON.parse(document.getElementById("resume-data").textContent);
  const sheets = document.getElementById("sheets");
  const measure = document.getElementById("measure");
  const modeButton = document.getElementById("reading-mode");
  const media = matchMedia("(max-width:710px)");
  let choice;
  try { choice = sessionStorage.getItem("resume-reading-mode"); } catch {}

  function fit() {
    const width = measure.getBoundingClientRect().width;
    if (width && sheets.clientWidth) {
      sheets.style.setProperty("--paper-scale", Math.min(1, sheets.clientWidth / width));
    }
  }

  function showMode() {
    const mode = media.matches ? (choice === "paper" ? "paper" : "flow") : "paper";
    document.body.dataset.reading = mode;
    if (modeButton) {
      modeButton.hidden = !media.matches;
      modeButton.textContent = mode === "flow" ? "看 A4 原版排版" : "切换手机适读";
      modeButton.setAttribute("aria-label", modeButton.textContent);
    }
    if (mode === "flow") {
      document.querySelectorAll("[data-flow-photo]").forEach(img => {
        if (!img.hasAttribute("src") && doc.detail?.photo) img.src = doc.detail.photo;
        img.hidden = !doc.detail?.photo;
      });
    }
    fit();
  }

  function render() {
    const subject = doc.detail || doc;
    const cap = subject?.workView === "projection" ? "职业路径规划" : "";
    const leaves = window.ResumeDetail.build(measure, subject, cap);
    const frames = leaves.map(leaf => {
      const f = document.createElement("div");
      f.className = "frame";
      f.append(leaf);
      return f;
    });
    sheets.replaceChildren(...frames);
    showMode();
  }

  if (modeButton) {
    modeButton.addEventListener("click", () => {
      choice = document.body.dataset.reading === "flow" ? "paper" : "flow";
      try { sessionStorage.setItem("resume-reading-mode", choice); } catch {}
      showMode();
    });
  }
  const printBtn = document.getElementById("print");
  if (printBtn) printBtn.addEventListener("click", () => window.print());

  media.addEventListener("change", showMode);
  render();
  new ResizeObserver(fit).observe(sheets);
  document.fonts?.ready.then(render);
})();
