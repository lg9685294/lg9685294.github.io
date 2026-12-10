(() => {
  "use strict";
  const META = [{"n":1,"pad":"01","ch":"ch0","chName":"00 · 封面与代表作目录","color":"#D92B2B","visual":true,"title":"封面 · AIGC 精品剧制片主管 / AI 短剧导演统筹"},{"n":2,"pad":"02","ch":"ch0","chName":"00 · 封面与代表作目录","color":"#D92B2B","visual":true,"title":"代表作品目录 · 六大核心项目正式海报 3D 弧幕索引墙"},{"n":3,"pad":"03","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":true,"title":"代表作一 ·《日薪一万，我在博物馆值夜班》开篇总览"},{"n":4,"pad":"04","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"项目背景与排期 · 四端热度实证、飞书立项书与 12 周甘特表"},{"n":5,"pad":"05","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"竞品分析 · 16 部悬疑怪谈竞品 A4 归档 ×《古董局中局》五维拆解"},{"n":6,"pad":"06","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"前期准备与世界观架构 · 首季拉片诊断、古籍实勘与四层世界观"},{"n":7,"pad":"07","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"剧本重构与边播边改闭环 · 四幕起承转合、三重代价与 38 镜情绪曲线"},{"n":8,"pad":"08","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":true,"title":"前 3 秒黄金开篇设计 · 二三季 11 镜强视觉钩子斜向胶囊阵列"},{"n":9,"pad":"09","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"开篇钩子系统设计 · 六维强留存方法论与审片门禁台账"},{"n":10,"pad":"10","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"角色一致性与视觉把控 · 解耦双母卡、7 人资产池与飞书图文 SOP"},{"n":11,"pad":"11","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"场景一致性设计（室内多机位）· 斜二轴测全屋母图与 12 镜锁轴实出"},{"n":12,"pad":"12","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"场景一致性设计（Blender 白模大场景）· S2/S3 双行三阶奇观管线"},{"n":13,"pad":"13","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"道具一致性设计 · 同底座四轮排障、18cm 手掌锚点与飞书统计表"},{"n":14,"pad":"14","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"分镜设计与执行脚本 · S2-EP04 连续 24 镜手绘草图、成片调度与 A4 派产工单"},{"n":15,"pad":"15","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"视频生成 · 273 独立节点与 662 条嵌套连线无限画布批量直出"},{"n":16,"pad":"16","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"AI 模型评测与迭代应用 · 50 镜测试库文件包、飞书双盲表与 S2.5 实镜对比"},{"n":17,"pad":"17","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"动作戏调度与白模控场 · 动捕白模、轻量 3D 机位台与高速对决拆镜"},{"n":18,"pad":"18","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"后期品控与团队交付 · REAPER 干声母版、ShotGate 自检台与四层飞书 SOP"},{"n":19,"pad":"19","ch":"ch1","chName":"01 ·《博物馆值夜班》精品剧","color":"#D92B2B","visual":false,"title":"双季核心成果 · 3D 体积物展柜、留存 54.2%、红果双季热度与 1,800 元/分总账"},{"n":20,"pad":"20","ch":"ch2","chName":"02 ·《予你深情》与右豹产线","color":"#D92B2B","visual":true,"title":"代表作二 ·《予你深情侵入余生》与右豹商业漫剧产线开篇总览"},{"n":21,"pad":"21","ch":"ch2","chName":"02 ·《予你深情》与右豹产线","color":"#D92B2B","visual":false,"title":"漫剧产线构建 · 单兵摸底、干声前置四步管线与 1→3→5 人阶梯建队"},{"n":22,"pad":"22","ch":"ch2","chName":"02 ·《予你深情》与右豹产线","color":"#D92B2B","visual":false,"title":"爆款竞品拆解与订单池初筛 · 16 部真实剧漫 A4 归档 × 订单池红黄绿筛本"},{"n":23,"pad":"23","ch":"ch2","chName":"02 ·《予你深情》与右豹产线","color":"#D92B2B","visual":false,"title":"试水止损与成本闭环 · 45→20 部止损漏斗、888 元/分全包拆账与 32% 净毛利"},{"n":24,"pad":"24","ch":"ch2","chName":"02 ·《予你深情》与右豹产线","color":"#D92B2B","visual":false,"title":"开篇钩子设计与内部赛马 · 多类女频钩子矩阵 × 96%+ 免检赛马台账"},{"n":25,"pad":"25","ch":"ch2","chName":"02 ·《予你深情》与右豹产线","color":"#D92B2B","visual":false,"title":"微表情控场与 2.5D 视觉定标 · 8 类哭戏分秒拆拍、ComfyUI 去油与口型对轨"},{"n":26,"pad":"26","ch":"ch2","chName":"02 ·《予你深情》与右豹产线","color":"#D92B2B","visual":false,"title":"AI 自动化提效与外包协同 · Vibe Coding .jsx、90+ 母卡与 85/15 外包门禁"},{"n":27,"pad":"27","ch":"ch2","chName":"02 ·《予你深情》与右豹产线","color":"#D92B2B","visual":false,"title":"破圈传播与 WE 大赛成果总账 · 线下商圈实景、WE 奖杯与 86 亿总账闭环"},{"n":28,"pad":"28","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D92B2B","visual":true,"title":"代表作三 ·《IMMORTAL》4K 写实科幻惊悚短片开篇（离职个人探索）"},{"n":29,"pad":"29","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D92B2B","visual":false,"title":"社媒选题与四维立项比稿 · 128 部样本雷达与 5 类科幻母题四维打分"},{"n":30,"pad":"30","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D92B2B","visual":false,"title":"4800K 深海视觉母锁与空间图册 · 4 角色骨相卡与 3,200m 密闭舱光位锚点"},{"n":31,"pad":"31","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D92B2B","visual":false,"title":"北美 PG-13 合规与画幅安全规范 · 双画幅安全线与审片避险定标"},{"n":32,"pad":"32","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D92B2B","visual":false,"title":"悬念倒置与 4 稿双语剧本重构 · 顺叙→倒置改稿痕迹与 .fountain 叠放"},{"n":33,"pad":"33","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D92B2B","visual":false,"title":"6 幕 35 镜视听节奏与张力调度 · 实体分镜缩略图墙与镜长节拍拆解"},{"n":34,"pad":"34","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D92B2B","visual":false,"title":"欧美真人皮肤 V1→V4 光学去 AI · 四轮单变量排障与真实肤质定标"},{"n":35,"pad":"35","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D92B2B","visual":false,"title":"35 镜多模型路由与连续长镜实证 · Seedance 2.5 × Veo 3.1 分戏调度与 1.25:1 损耗"},{"n":36,"pad":"36","ch":"ch3","chName":"03 ·《IMMORTAL》4K写实科幻短片","color":"#D92B2B","visual":false,"title":"4800K 达芬奇调色与双响度母带 · DaVinci 节点调色 × Premiere 35 镜三轨定剪"},{"n":37,"pad":"37","ch":"ch4","chName":"04 · 微盟双11与淘宝短剧","color":"#D92B2B","visual":true,"title":"代表作四 · 微盟双 11 家电 3C 矩阵 × 淘宝《公关菜鸟》商业视效开篇"},{"n":38,"pad":"38","ch":"ch4","chName":"04 · 微盟双11与淘宝短剧","color":"#D92B2B","visual":false,"title":"商业反讲与 48h 动态预演锁镜 · 需求拆解、拍前锁镜与千川 80+ 拆条"},{"n":39,"pad":"39","ch":"ch4","chName":"04 · 微盟双11与淘宝短剧","color":"#D92B2B","visual":false,"title":"3C 硬件蒙版冻结与微距流光控制 · 真机零畸变分层保真管线"},{"n":40,"pad":"40","ch":"ch4","chName":"04 · 微盟双11与淘宝短剧","color":"#D92B2B","visual":false,"title":"Mocha 亚像素跟踪与真标无损回贴 · AE 2024 平面跟踪与 1.8× 四角锁点核验"},{"n":41,"pad":"41","ch":"ch4","chName":"04 · 微盟双11与淘宝短剧","color":"#D92B2B","visual":false,"title":"《公关菜鸟》12 套换装预演与爽点挂车 · ComfyUI 锁骨相预演与 4,305 万闭环"},{"n":42,"pad":"42","ch":"ch5","chName":"05 · 京东×快手4.2亿特工剧","color":"#D92B2B","visual":true,"title":"代表作五 · 京东 × 快手星芒《重生之我在AI世界当特工》开篇总览"},{"n":43,"pad":"43","ch":"ch5","chName":"05 · 京东×快手4.2亿特工剧","color":"#D92B2B","visual":false,"title":"实拍绿幕驻组场记与 4h 前店后厂 · 影棚机位焦段光位采集闭环"},{"n":44,"pad":"44","ch":"ch5","chName":"05 · 京东×快手4.2亿特工剧","color":"#D92B2B","visual":false,"title":"灭点反推 SDXL 40 镜赛博绘景 · 透视对齐与 2024 代际工具链实证"},{"n":45,"pad":"45","ch":"ch5","chName":"05 · 京东×快手4.2亿特工剧","color":"#D92B2B","visual":false,"title":"三层绿幕光学合成与零白边咬合 · AE 2024 Roto 3.0 精抠与 6.5px 辉光反包"},{"n":46,"pad":"46","ch":"ch5","chName":"05 · 京东×快手4.2亿特工剧","color":"#D92B2B","visual":false,"title":"618 真机植入、双空间套底与 4.2 亿总账 · 棚拍真机流光、达芬奇套底与官方战报"},{"n":47,"pad":"47","ch":"ch6","chName":"06 · 车企案例、收官总账与个人档案","color":"#D92B2B","visual":true,"title":"代表作六 · 广汽丰田赛那《旅程与AI》× 宁德时代广州车展互动开篇"},{"n":48,"pad":"48","ch":"ch6","chName":"06 · 车企案例、收官总账与个人档案","color":"#D92B2B","visual":false,"title":"2023 初代 SD 1.5 锁车线与 PPM 动态预演 · 7 天→2 天拍前定稿提效"},{"n":49,"pad":"49","ch":"ch6","chName":"06 · 车企案例、收官总账与个人档案","color":"#D92B2B","visual":false,"title":"预演机位实拍转绘咬合与官宣三联 · 同机位棚拍对齐与官宣成片交付"},{"n":50,"pad":"50","ch":"ch6","chName":"06 · 车企案例、收官总账与个人档案","color":"#D92B2B","visual":false,"title":"宁德时代车展 6 套奇观换脸底片工程 · 45° 漫射光与领口净空底片规范"},{"n":51,"pad":"51","ch":"ch6","chName":"06 · 车企案例、收官总账与个人档案","color":"#D92B2B","visual":false,"title":"工业化总账 · 2021–2026 四年半五阶跃迁与三盘成本工业化交付能力"},{"n":52,"pad":"52","ch":"ch6","chName":"06 · 车企案例、收官总账与个人档案","color":"#D92B2B","visual":false,"title":"个人详情页 · 4 年+全链路履历、三盘战绩与联系方式"}];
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

