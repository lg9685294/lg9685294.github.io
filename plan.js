(() => {
  const chips = [...document.querySelectorAll("[data-plan-filter]")];
  const rows = [...document.querySelectorAll(".pln-row")];
  const countEl = document.getElementById("pln-count");
  const toast = document.getElementById("pln-toast");

  function applyFilter(key) {
    let shown = 0;
    for (const row of rows) {
      const match = key === "all" || (key === "done" ? row.dataset.status === "done" : key === "direct" ? row.dataset.tag === "direct" : row.dataset.ch === key);
      row.hidden = !match;
      if (match) shown++;
    }
    for (const chip of chips) {
      chip.setAttribute("aria-pressed", chip.dataset.planFilter === key ? "true" : "false");
    }
    if (countEl) countEl.textContent = "当前显示 " + shown + " / " + rows.length + " 页（底部含总结页）";
  }

  for (const chip of chips) {
    chip.addEventListener("click", () => applyFilter(chip.dataset.planFilter));
  }

  // Ensure anchor jumps inside summary unhide target row if filtered
  document.addEventListener("click", e => {
    const link = e.target.closest('a[href^="#p"]');
    if (!link) return;
    const target = document.querySelector(link.getAttribute("href"));
    if (target && target.hidden) applyFilter("all");
  });

  // Lightbox preview
  const modal = document.getElementById("pln-modal");
  const modalImg = document.getElementById("pln-modal-img");
  const modalTitle = document.getElementById("pln-modal-title");
  const modalClose = document.getElementById("pln-modal-close");

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    if (modalImg) modalImg.removeAttribute("src");
  }

  for (const btn of document.querySelectorAll("[data-zoom-src]")) {
    btn.addEventListener("click", () => {
      if (!modal || !modalImg) return;
      modalImg.src = btn.dataset.zoomSrc;
      modalImg.alt = btn.dataset.zoomTitle || "";
      if (modalTitle) modalTitle.textContent = btn.dataset.zoomTitle || "";
      modal.hidden = false;
    });
  }
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", e => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  // Copy link button
  const copyBtn = document.getElementById("btn-copy-plan");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const shareUrl = location.origin + "/plan/" + (location.hash || "");
      try {
        await navigator.clipboard.writeText(shareUrl);
        if (toast) {
          toast.textContent = "已复制修改方案链接：" + shareUrl;
          toast.hidden = false;
          clearTimeout(toast._t);
          toast._t = setTimeout(() => { toast.hidden = true; }, 2400);
        }
      } catch {}
    });
  }
})();
