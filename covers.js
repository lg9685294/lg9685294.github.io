(() => {
  "use strict";
  const dataEl = document.getElementById("covers-data");
  if (!dataEl) return;
  const ITEMS = JSON.parse(dataEl.textContent);
  const body = document.body;
  const modeBtns = [...document.querySelectorAll("[data-cover-mode]")];
  const pills = [...document.querySelectorAll("[data-cover-select]")];
  const stageImg = document.getElementById("cvr-stage-img");
  const stageTitle = document.getElementById("cvr-stage-title");
  const stageDesc = document.getElementById("cvr-stage-desc");
  const toast = document.getElementById("cvr-toast");
  let idx = 0;
  let toastTimer;

  function setMode(mode) {
    body.dataset.mode = mode;
    for (const b of modeBtns) b.setAttribute("aria-pressed", String(b.dataset.coverMode === mode));
  }

  function showCover(nextIdx, switchStage = false) {
    idx = (nextIdx + ITEMS.length) % ITEMS.length;
    const item = ITEMS[idx];
    if (switchStage) setMode("stage");
    stageImg.src = item.image;
    stageImg.alt = item.badge + " · " + item.title;
    stageTitle.textContent = item.badge + "｜" + item.title;
    stageDesc.textContent = item.focus;
    for (const [i, p] of pills.entries()) p.setAttribute("aria-pressed", String(i === idx));
    const hash = body.dataset.mode === "stage" ? "#cover-" + item.id : "";
    const url = new URL(location.pathname + hash, location.href);
    if (url.href !== location.href) history.replaceState(null, "", url);
  }

  for (const b of modeBtns) {
    b.addEventListener("click", () => {
      const m = b.dataset.coverMode;
      setMode(m);
      if (m === "stage") showCover(idx, true);
      else history.replaceState(null, "", location.pathname);
    });
  }

  document.querySelectorAll("[data-open-cover]").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.openCover;
      const found = ITEMS.findIndex(x => x.id === targetId);
      showCover(found >= 0 ? found : 0, true);
      window.scrollTo({top: 0, behavior: "instant"});
    });
  });

  pills.forEach((p, i) => p.addEventListener("click", () => showCover(i, true)));
  document.getElementById("cvr-prev")?.addEventListener("click", () => showCover(idx - 1, true));
  document.getElementById("cvr-next")?.addEventListener("click", () => showCover(idx + 1, true));

  document.getElementById("btn-copy-cover")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      toast.textContent = body.dataset.mode === "stage"
        ? "已复制「" + ITEMS[idx].shortLabel + "」的直达链接"
        : "已复制封面比稿页链接";
    } catch {
      toast.textContent = "请直接复制浏览器地址栏链接";
    }
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2300);
  });

  document.addEventListener("keydown", e => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.target.closest("input,textarea,select")) return;
    if (body.dataset.mode === "stage") {
      if (e.key === "ArrowLeft") { e.preventDefault(); showCover(idx - 1, true); }
      else if (e.key === "ArrowRight") { e.preventDefault(); showCover(idx + 1, true); }
      else if (e.key === "Escape") { e.preventDefault(); setMode("grid"); history.replaceState(null, "", location.pathname); }
    }
    if (/^[1-5]$/.test(e.key)) {
      e.preventDefault();
      showCover(Number(e.key) - 1, true);
    }
  });

  function syncFromHash() {
    const m = /^#cover-([a-z0-9-]+)$/i.exec(location.hash);
    if (m) {
      const found = ITEMS.findIndex(x => x.id === m[1].toLowerCase());
      if (found >= 0) { showCover(found, true); return; }
    }
    showCover(0, false);
    setMode("grid");
  }
  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();
})();
