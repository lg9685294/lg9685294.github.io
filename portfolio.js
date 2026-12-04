(() => {
  "use strict";
  const META = [{"n":1,"pad":"01","ch":"ch0","chName":"00 · 封面、履历与代表作总览","color":"#D92B2B","visual":true,"title":"封面 · AIGC 精品剧项目制片 / 导演向 AI 视频主管"},{"n":2,"pad":"02","ch":"ch0","chName":"00 · 封面、履历与代表作总览","color":"#D92B2B","visual":false,"title":"个人详情页 · 4年+全链路工作履历与带队核心战绩"},{"n":3,"pad":"03","ch":"ch0","chName":"00 · 封面、履历与代表作总览","color":"#D92B2B","visual":true,"title":"代表作品 · 六大核心项目正式海报索引墙"},{"n":4,"pad":"04","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":true,"title":"代表作一 ·《日薪一万，我在博物馆值夜班》开篇总览"},{"n":5,"pad":"05","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"接手与排期管理 · 首季四端实证、飞书立项需求与双季 12 周 WBS 排期"},{"n":6,"pad":"06","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"痛点诊断与世界观 · Backlot 首季拉片、多馆古籍草图推导与 24H 昼夜秩序"},{"n":7,"pad":"07","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"剧本重构与边播边改 · S2–S3 四幕起承转合、三重代价与情绪危峰校准"},{"n":8,"pad":"08","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D4A359","visual":false,"title":"剧本与故事开发 · 单集 90 秒分秒编排与前 3 秒视觉钩子"},{"n":9,"pad":"09","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D4A359","visual":false,"title":"角色一致性与视觉把控 · 双色温设定矩阵与飞书 SOP 规范"},{"n":10,"pad":"10","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D4A359","visual":false,"title":"成片质量与视觉风格 · 斜二轴测全局空间母图与 6 机位锁定"},{"n":11,"pad":"11","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D4A359","visual":false,"title":"成片质量与视觉风格 · AI 驱动 Blender 白模大场景管线"},{"n":12,"pad":"12","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D4A359","visual":false,"title":"流程标准化与制作提效 · 古物体量四轮排障与手掌比例母卡"},{"n":13,"pad":"13","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D4A359","visual":false,"title":"AI工具实操与评测 · 无限画布模块化资产挂接与单级直出"},{"n":14,"pad":"14","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D4A359","visual":false,"title":"AI工具实操与评测 · 50 镜标准考题盲测与分戏算力路由"},{"n":15,"pad":"15","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D4A359","visual":false,"title":"镜头语言与视听叙事 · 全量程景别收放调度与 Seedance 2.5"},{"n":16,"pad":"16","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D4A359","visual":false,"title":"拍摄执行与剪辑后期 · 干声前置声画母版定标与去 AI 终调"},{"n":17,"pad":"17","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D4A359","visual":false,"title":"带队与流程搭建 · 飞书 5 人组周排期定额与剪前红蓝标门禁"},{"n":18,"pad":"18","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D4A359","visual":false,"title":"效果数据与业务结果 · 飞书投流留存复盘 SOP 与 1.6 亿总账"},{"n":19,"pad":"19","ch":"ch2","chName":"02 ·《予你深情》与不鸣产线附录","color":"#D4A359","visual":true,"title":"代表作二 ·《予你深情侵入余生》女频旗舰漫剧开篇总览"},{"n":20,"pad":"20","ch":"ch2","chName":"02 ·《予你深情》与不鸣产线附录","color":"#D4A359","visual":false,"title":"角色一致性与视觉把控 · SDXL 2.5D 防偏移标尺与 ComfyUI 定标流"},{"n":21,"pad":"21","ch":"ch2","chName":"02 ·《予你深情》与不鸣产线附录","color":"#D4A359","visual":false,"title":"角色一致性与视觉把控 · 反特征打标与 ControlNet 16 套礼服母卡"},{"n":22,"pad":"22","ch":"ch2","chName":"02 ·《予你深情》与不鸣产线附录","color":"#D4A359","visual":false,"title":"镜头语言与视听叙事 · 重头哭戏四阶微表情演进与 ≤3 帧对轨"},{"n":23,"pad":"23","ch":"ch2","chName":"02 ·《予你深情》与不鸣产线附录","color":"#D4A359","visual":false,"title":"流程标准化与制作提效 · AI 脚本自动排轨与 Premiere 多轨精剪"},{"n":24,"pad":"24","ch":"ch2","chName":"02 ·《予你深情》与不鸣产线附录","color":"#D4A359","visual":false,"title":"排期预算与交付管理 · 上游母卡内控、组内 SOP 与外包验收门禁"},{"n":25,"pad":"25","ch":"ch2","chName":"02 ·《予你深情》与不鸣产线附录","color":"#D4A359","visual":false,"title":"团队统筹与投流转化 · 多组赛马 96%+ 过审领跑与多钩子拆条破圈"},{"n":26,"pad":"26","ch":"ch2","chName":"02 ·《予你深情》与不鸣产线附录","color":"#D4A359","visual":false,"title":"不鸣产线经营附录 · 右豹 × 百度订单池拆本排雷与两级止损漏斗"},{"n":27,"pad":"27","ch":"ch2","chName":"02 ·《予你深情》与不鸣产线附录","color":"#D4A359","visual":false,"title":"不鸣产线经营附录 · 540 集分戏路由与单分钟约 1,450 元总账"},{"n":28,"pad":"28","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D4A359","visual":true,"title":"代表作三 ·《IMMORTAL》4K 写实科幻悬疑短片开篇总览"},{"n":29,"pad":"29","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D4A359","visual":false,"title":"选题与创意策略 · 密闭科幻半自动筛片流与 4800K 写实定调"},{"n":30,"pad":"30","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D4A359","visual":false,"title":"用户市场与平台适配 · 受众留存调研、视觉合规与深海空间定标"},{"n":31,"pad":"31","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D4A359","visual":false,"title":"剧本与故事开发 · 非线性悬念倒置重排与 6 幕 35 镜张力结构"},{"n":32,"pad":"32","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D4A359","visual":false,"title":"AI工具实操与评测 · 欧美写实人像 V1→V4 光学去 AI 迭代与运镜"},{"n":33,"pad":"33","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D4A359","visual":false,"title":"镜头语言与完整交付 · Premiere 定剪对轨 × DaVinci 冷青调色闭环"},{"n":34,"pad":"34","ch":"ch4","chName":"04 · 微盟双11与淘宝短剧","color":"#D4A359","visual":true,"title":"代表作四 · 微盟双 11 家电 3C 矩阵 × 淘宝冠名《公关菜鸟》总览"},{"n":35,"pad":"35","ch":"ch4","chName":"04 · 微盟双11与淘宝短剧","color":"#D4A359","visual":false,"title":"跨团队与对外协作 · 商业需求反讲动态预演锁镜与千川 80+ 拆条"},{"n":36,"pad":"36","ch":"ch4","chName":"04 · 微盟双11与淘宝短剧","color":"#D4A359","visual":false,"title":"成片质量与视觉风格 · 3C 商品轮廓保真冻结与 Mocha 真标回贴"},{"n":37,"pad":"37","ch":"ch4","chName":"04 · 微盟双11与淘宝短剧","color":"#D4A359","visual":false,"title":"效果数据与业务结果 · ComfyUI 穿搭预演与爽点挂车 4,305 万闭环"},{"n":38,"pad":"38","ch":"ch5","chName":"05 · 京东×快手4.2亿特工剧","color":"#D4A359","visual":true,"title":"代表作五 · 京东独家冠名 × 快手星芒《重生之我在AI世界当特工》总览"},{"n":39,"pad":"39","ch":"ch5","chName":"05 · 京东×快手4.2亿特工剧","color":"#D4A359","visual":false,"title":"拍摄执行与剪辑后期 · 驻绿幕棚机位焦段光位场记与 SDXL 逆向绘景"},{"n":40,"pad":"40","ch":"ch5","chName":"05 · 京东×快手4.2亿特工剧","color":"#D4A359","visual":false,"title":"拍摄执行与剪辑后期 · 40+ 镜赛博绘景透视反求与 AE 三层光学合成"},{"n":41,"pad":"41","ch":"ch5","chName":"05 · 京东×快手4.2亿特工剧","color":"#D4A359","visual":false,"title":"效果数据与业务结果 · 618 挂车真机高保真植入、达芬奇套底与复盘"},{"n":42,"pad":"42","ch":"ch6","chName":"06 · 丰田/宁德时代与收官总账","color":"#D4A359","visual":true,"title":"代表作六 · 广汽丰田赛那《旅程与AI》× 宁德时代广州车展总览"},{"n":43,"pad":"43","ch":"ch6","chName":"06 · 丰田/宁德时代与收官总账","color":"#D4A359","visual":false,"title":"跨团队与对外协作 · 广汽丰田赛那 SD 1.5 锁车线预演与转绘咬合"},{"n":44,"pad":"44","ch":"ch6","chName":"06 · 丰田/宁德时代与收官总账","color":"#D4A359","visual":false,"title":"流程标准化与制作提效 · 宁德时代车展 6 套底片标准化与 >98% 实时合成"},{"n":45,"pad":"45","ch":"ch6","chName":"06 · 丰田/宁德时代与收官总账","color":"#D4A359","visual":false,"title":"完整制作与成片交付 · 四年半五阶跃迁与 AIGC 工业化交付总账"}];
  const byId = id => document.getElementById(id);
  const body = document.body;
  const deck = byId("pf-deck");
  const slots = Array.from(deck.querySelectorAll(".pf-slot"));
  const modes = Array.from(document.querySelectorAll("[data-set-mode]"));
  const drawer = byId("chapter-drawer");
  const outline = byId("pf-outline");
  const filterInput = byId("pf-filter");
  const compact = matchMedia("(max-width:710px)");
  const groups = new Map();
  const pageButtons = new Map();
  const chapterNodes = new Map();
  let selected = 1;
  let mode = "";
  let frame = 0;
  let toastTimeout;

  function make(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }
  function chapterName(meta) { return meta.chName.replace(/^\d+\s*·\s*/, ""); }

  for (const entry of META) {
    if (!groups.has(entry.ch)) groups.set(entry.ch, []);
    groups.get(entry.ch).push(entry);
  }
  for (const [key, entries] of groups) {
    const first = entries[0];
    const chapter = make("details", "pf-chapter");
    const label = make("summary");
    label.append(make("span", "pf-ch-no", first.chName.slice(0, 2)), make("span", "", chapterName(first)));
    const list = make("div", "pf-list");
    for (const item of entries) {
      const button = make("button", "pf-ol-item");
      button.type = "button";
      button.dataset.idx = String(item.n);
      button.append(make("span", "pf-ol-no", item.pad), make("span", "", item.title));
      button.addEventListener("click", () => openPage(item.n, true));
      list.append(button);
      pageButtons.set(item.n, button);
    }
    chapter.append(label, list);
    outline.append(chapter);
    chapterNodes.set(key, chapter);
    filterInput.add(new Option(chapterName(first), key));
  }
  filterInput.add(new Option("视觉跨页", "visual"));
  byId("pf-summary").textContent = groups.size + " 个章节 · " + META.length + " 页";
  byId("btn-prev").addEventListener("click", () => openPage(selected - 1));
  byId("btn-next").addEventListener("click", () => openPage(selected + 1));

  function scheduleLayout() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (mode === "stage") {
        if (deck.clientWidth && deck.clientHeight) {
          const scale = Math.min(deck.clientWidth / 1920, deck.clientHeight / 1080);
          deck.style.setProperty("--stage-scale", String(scale));
        }
      }
    });
  }
  function applyFilter() {
    const key = filterInput.value;
    let count = 0;
    for (const [i, slot] of slots.entries()) {
      const item = META[i];
      const hidden = key !== "all" && (key === "visual" ? !item.visual : item.ch !== key);
      slot.classList.toggle("is-filtered-out", hidden);
      if (!hidden) count++;
    }
    byId("pf-results").textContent = count + " 页";
    if (mode === "grid") deck.scrollTop = 0;
    scheduleLayout();
  }
  function switchMode(next) {
    if (mode === next) return;
    mode = next;
    body.dataset.mode = next;
    for (const button of modes) button.setAttribute("aria-pressed", String(button.dataset.setMode === next));
    for (const [i, slot] of slots.entries()) {
      if (next === "grid") {
        slot.tabIndex = 0;
        slot.setAttribute("role", "button");
        slot.setAttribute("aria-label", "打开第 " + META[i].n + " 页，" + META[i].title);
        slot.firstElementChild.setAttribute("aria-hidden", "true");
      } else {
        slot.removeAttribute("tabindex");
        slot.removeAttribute("role");
        slot.removeAttribute("aria-label");
        slot.firstElementChild.removeAttribute("aria-hidden");
      }
    }
    scheduleLayout();
  }
  function updatePage(n) {
    const oldButton = pageButtons.get(selected);
    if (oldButton) oldButton.removeAttribute("aria-current");
    slots[selected - 1].classList.remove("is-active");
    selected = n;
    const meta = META[n - 1];
    slots[n - 1].classList.add("is-active");
    pageButtons.get(n).setAttribute("aria-current", "page");
    chapterNodes.get(meta.ch).open = true;
    byId("pf-chapter-label").textContent = chapterName(meta);
    byId("pf-cur-title").textContent = meta.title;
    byId("pf-counter").textContent = meta.pad + " / " + META.length;
    byId("btn-prev").disabled = n === 1;
    byId("btn-next").disabled = n === META.length;
  }
  function setFragment(value) {
    const match = /^#p(\d+)$/.exec(value);
    const url = new URL(match ? "/portfolio/" + Number(match[1]) + "/" : "/portfolio/", location.href);
    if (!match) url.hash = value;
    if (url.href !== location.href) history.replaceState(null, "", url);
    updateTextLink();
  }
  function updateTextLink() {
    const path = mode === "stage" ? "/portfolio/" + selected + "/" : "/portfolio/";
    document.querySelector(".pf-text-link").href = path+"index.txt";
    document.querySelector('link[rel=alternate][type="text/plain"]').href=path+"index.txt";
  }
  function openPage(n, fromList = false, updateUrl = true) {
    n = Math.min(META.length, Math.max(1, n));
    switchMode("stage");
    updatePage(n);
    if (updateUrl) setFragment("#p" + META[n - 1].pad);
    if (fromList && compact.matches) {
      drawer.open = false;
      window.scrollTo({top:0, behavior:"instant"});
      byId("pf-counter").setAttribute("tabindex", "-1");
      byId("pf-counter").focus({preventScroll:true});
    }
    scheduleLayout();
  }
  function gridFragment() { return filterInput.value === "all" ? "#grid" : "#grid-" + filterInput.value; }
  function openGrid(updateUrl = true) {
    switchMode("grid");
    if (updateUrl) setFragment(gridFragment());
    scheduleLayout();
  }
  function loadFragment() {
    const match = /^#p(\d{1,2})$/i.exec(location.hash);
    const direct=/^\/portfolio\/(\d+)(?:\/(?:index\.html)?)?$/.exec(location.pathname);
    if (match) openPage(Number(match[1]), false, false);
    else if (/^#grid(?:-(.+))?$/.test(location.hash)) {
      const key = location.hash.slice(6);
      filterInput.value = groups.has(key) || key === "visual" ? key : "all";
      applyFilter();
      openGrid(false);
    } else if (direct) openPage(Number(direct[1]), false, false);
    else if (new URL(location.href).searchParams.has("page")) {
      openPage(Number(new URL(location.href).searchParams.get("page")), false, false);
    } else if (compact.matches) openGrid(false);
    else openPage(1, false, false);
    updateTextLink();
  }
  filterInput.addEventListener("change", () => { applyFilter(); setFragment(gridFragment()); });
  for (const button of modes) button.addEventListener("click", () => button.dataset.setMode === "grid" ? openGrid() : openPage(selected));
  deck.addEventListener("click", event => {
    const slot = event.target.closest(".pf-slot");
    if (slot && mode === "grid") openPage(Number(slot.dataset.idx), true);
  });
  deck.addEventListener("keydown", event => {
    if (mode === "grid" && (event.key === "Enter" || event.key === " ")) {
      const slot = event.target.closest(".pf-slot");
      if (slot) {event.preventDefault(); openPage(Number(slot.dataset.idx), true);}
    }
  });
  function notify(message) {
    const toast = byId("pf-toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {toast.hidden = true;}, 2300);
  }
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      else notify("当前浏览器支持双指放大页面");
    } catch { notify("当前浏览器无法进入全屏"); }
  }
  window.addEventListener("hashchange", loadFragment);
  document.addEventListener("fullscreenchange", () => {
    byId("btn-fullscreen").textContent = document.fullscreenElement ? "退出全屏" : "全屏";
    scheduleLayout();
  });
  document.addEventListener("keydown", event => {
    const target = event.target;
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || target.closest("input,select,textarea,[contenteditable=true]")) return;
    if (mode === "stage" && ["ArrowLeft","ArrowRight","Home","End"].includes(event.key)) {
      event.preventDefault();
      openPage(event.key === "Home" ? 1 : event.key === "End" ? META.length : selected + (event.key === "ArrowLeft" ? -1 : 1));
    } else if (event.key.toLowerCase() === "g") {
      mode === "grid" ? openPage(selected) : openGrid();
    } else if (event.key.toLowerCase() === "f" && mode === "stage") fullscreen();
  });
  byId("btn-fullscreen").addEventListener("click", fullscreen);
  byId("btn-print-deck")?.addEventListener("click", async () => { const imgs = Array.from(deck.querySelectorAll("img[loading=lazy]")); imgs.forEach(i => { i.loading = "eager"; }); await Promise.all(imgs.map(i => i.decode().catch(() => {}))); window.print(); });
  byId("btn-copy-link").addEventListener("click", async () => {
    setFragment(mode === "grid" ? gridFragment() : "#p" + META[selected - 1].pad);
    try {await navigator.clipboard.writeText(location.href); notify("已复制当前链接");}
    catch {window.prompt("复制当前链接", location.href);}
  });
  drawer.open = !compact.matches;
  for (const link of document.querySelectorAll(".ui-id,.ui-nav a:first-child")) {
    link.href = "/resume/detail/";
  }
  compact.addEventListener("change", () => {drawer.open = !compact.matches; scheduleLayout();});
  new ResizeObserver(scheduleLayout).observe(deck);
  window.addEventListener("resize", scheduleLayout);
  updatePage(1);
  applyFilter();
  loadFragment();
  body.classList.add("pf-ready");
  scheduleLayout();
})();

