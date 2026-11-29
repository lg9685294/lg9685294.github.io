(() => {
  "use strict";
  const META = [{"n": 1, "pad": "01", "ch": "ch0", "chName": "00 · 封面与代表作总览", "color": "#94A3B8", "visual": true, "title": "封面 · 个人定位与核心代表作"}, {"n": 2, "pad": "02", "ch": "ch0", "chName": "00 · 封面与代表作总览", "color": "#94A3B8", "visual": false, "title": "代表作品总览 · 六大核心项目矩阵"}, {"n": 3, "pad": "03", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": true, "title": "代表作一 ·《日薪一万，我在博物馆值夜班》开篇总览"}, {"n": 4, "pad": "04", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "《博物馆值夜班》项目背景、跨季接棒与首季痛点诊断"}, {"n": 5, "pad": "05", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "剧本重构（一）：地方志古籍考据与中式器物悬疑世界观"}, {"n": 6, "pad": "06", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "剧本重构（二）：紧周期四阶边播边改与二、三季起承转合"}, {"n": 7, "pad": "07", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "剧本重构（三）：三重等价代价枷锁与「受挫—反转」情绪走势"}, {"n": 8, "pad": "08", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "剧本重构（四）：单集 90s 分秒编排与前 3 秒视觉钩子矩阵"}, {"n": 9, "pad": "09", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "人物一致性设计：前后季设定板范式重构与核心角色矩阵"}, {"n": 10, "pad": "10", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "室内高频场景稳定性：45° 斜俯视全局资产与 6 机位锁定"}, {"n": 11, "pad": "11", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "恢弘大场景稳定性：自研 AI 控 Blender 白模管线"}, {"n": 12, "pad": "12", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "道具一致性设计：「标准手掌参照尺」控尺寸法与双态资产矩阵"}, {"n": 13, "pad": "13", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "无限画布模块化资产挂接与单级直出视频工作台"}, {"n": 14, "pad": "14", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "破「拉抽屉」全量程阶梯分镜调度与 Seedance 2.5 四维升级"}, {"n": 15, "pad": "15", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "配音干声前置定剪（Audio-First）与 REAPER 悬疑声场工程"}, {"n": 16, "pad": "16", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "后期超分与去 AI 感影调：Topaz Video AI 实机分流 × 达芬奇调色"}, {"n": 17, "pad": "17", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": true, "title": "剪辑前素材生成质量初审与全剧 3,602 镜段逐镜复盘台"}, {"n": 18, "pad": "18", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "制片统筹与品控 SOP：5 人组协同、L0—L3 分级控本与审片熔断"}, {"n": 19, "pad": "19", "ch": "ch1", "chName": "01 ·《博物馆值夜班》精品剧", "color": "#E8A838", "visual": false, "title": "《博物馆值夜班》收官复盘：跨季画面升级对比、竖屏买量切片与交付总账"}, {"n": 20, "pad": "20", "ch": "ch2", "chName": "02 ·《予你深情》与540集产线", "color": "#F472B6", "visual": true, "title": "代表作二 ·《予你深情侵入余生》与百集漫剧产线开篇总览"}, {"n": 21, "pad": "21", "ch": "ch2", "chName": "02 ·《予你深情》与540集产线", "color": "#F472B6", "visual": false, "title": "2.5D 画风防双向偏移标尺与 ComfyUI 实机定标工作流"}, {"n": 22, "pad": "22", "ch": "ch2", "chName": "02 ·《予你深情》与540集产线", "color": "#F472B6", "visual": false, "title": "破除光线塑料感与 16 套高定礼服跨场景材质光比母卡"}, {"n": 23, "pad": "23", "ch": "ch2", "chName": "02 ·《予你深情》与540集产线", "color": "#F472B6", "visual": false, "title": "女频重头哭戏四阶微表情演进与 ≤3 帧口型同步工程"}, {"n": 24, "pad": "24", "ch": "ch2", "chName": "02 ·《予你深情》与540集产线", "color": "#F472B6", "visual": false, "title": "AI 脚本自动装配与 Premiere Pro 实机多轨精剪工程"}, {"n": 25, "pad": "25", "ch": "ch2", "chName": "02 ·《予你深情》与540集产线", "color": "#F472B6", "visual": true, "title": "《予你深情侵入余生》核心季连续成片拉片墙"}, {"n": 26, "pad": "26", "ch": "ch2", "chName": "02 ·《予你深情》与540集产线", "color": "#F472B6", "visual": false, "title": "《予你深情》多组赛马免检交付、前 3 秒钩子拆条与线下破圈实证"}, {"n": 27, "pad": "27", "ch": "ch2", "chName": "02 ·《予你深情》与540集产线", "color": "#F472B6", "visual": false, "title": "产线标准横向复制（一）：右豹 × 百度订单池 AI 拆本排雷与立项漏斗"}, {"n": 28, "pad": "28", "ch": "ch2", "chName": "02 ·《予你深情》与540集产线", "color": "#F472B6", "visual": false, "title": "产线标准横向复制（二）：540 集分戏路由与 1,450 元/分双口径成本账"}, {"n": 29, "pad": "29", "ch": "ch3", "chName": "03 ·《IMMORTAL》4K出海短片", "color": "#38BDF8", "visual": true, "title": "代表作三 ·《IMMORTAL》4K 欧美写实科幻出海短片开篇总览"}, {"n": 30, "pad": "30", "ch": "ch3", "chName": "03 ·《IMMORTAL》4K出海短片", "color": "#38BDF8", "visual": false, "title": "出海半自动选题筛片流与好莱坞冷峻写实定调工作台"}, {"n": 31, "pad": "31", "ch": "ch3", "chName": "03 ·《IMMORTAL》4K出海短片", "color": "#38BDF8", "visual": false, "title": "北美风俗禁忌适配、当地竞品调研与深海空间资产定标"}, {"n": 32, "pad": "32", "ch": "ch3", "chName": "03 ·《IMMORTAL》4K出海短片", "color": "#38BDF8", "visual": false, "title": "《IMMORTAL》悬念倒置剧本重排与 6 幕 35 镜张力编排"}, {"n": 33, "pad": "33", "ch": "ch3", "chName": "03 ·《IMMORTAL》4K出海短片", "color": "#38BDF8", "visual": false, "title": "欧美真人皮肤生理定标、分级投产路由与连续长镜调度"}, {"n": 34, "pad": "34", "ch": "ch3", "chName": "03 ·《IMMORTAL》4K出海短片", "color": "#38BDF8", "visual": false, "title": "北美流媒体字幕声场质检与 PR × REAPER 实机精剪工程"}, {"n": 35, "pad": "35", "ch": "ch4", "chName": "04 · 微盟双11与淘宝短剧", "color": "#FB923C", "visual": true, "title": "代表作四 · 微盟双 11 家电 3C 商业短片矩阵 × 淘宝冠名《公关菜鸟》总览"}, {"n": 36, "pad": "36", "ch": "ch4", "chName": "04 · 微盟双11与淘宝短剧", "color": "#FB923C", "visual": false, "title": "商业需求反讲（Debrief）与飞书巨量千川 80+ 拆条协同看板"}, {"n": 37, "pad": "37", "ch": "ch4", "chName": "04 · 微盟双11与淘宝短剧", "color": "#FB923C", "visual": false, "title": "电商硬件「零畸变」三阶保真管线与 AE Mocha 实机平面跟踪"}, {"n": 38, "pad": "38", "ch": "ch4", "chName": "04 · 微盟双11与淘宝短剧", "color": "#FB923C", "visual": false, "title": "淘宝冠名《公关菜鸟》开机前 ComfyUI 实机换装光影预演"}, {"n": 39, "pad": "39", "ch": "ch4", "chName": "04 · 微盟双11与淘宝短剧", "color": "#FB923C", "visual": false, "title": "定制短剧情绪峰值种草植入与双端商业转化结案复盘"}, {"n": 40, "pad": "40", "ch": "ch5", "chName": "05 · 京东×快手4.2亿特工剧", "color": "#2DD4BF", "visual": true, "title": "代表作五 · 京东独家冠名 × 快手星芒《重生之我在AI世界当特工》总览"}, {"n": 41, "pad": "41", "ch": "ch5", "chName": "05 · 京东×快手4.2亿特工剧", "color": "#2DD4BF", "visual": false, "title": "618 紧迫档期破局：实拍片场跟组场记与 AI 数字绘景协同流"}, {"n": 42, "pad": "42", "ch": "ch5", "chName": "05 · 京东×快手4.2亿特工剧", "color": "#2DD4BF", "visual": false, "title": "40+ 镜赛博数字绘景与 Nuke / AE 实机三层绿幕合成工程"}, {"n": 43, "pad": "43", "ch": "ch5", "chName": "05 · 京东×快手4.2亿特工剧", "color": "#2DD4BF", "visual": false, "title": "618 挂载 3C 数码实物微距合成与 DaVinci 实机冷青套底"}, {"n": 44, "pad": "44", "ch": "ch5", "chName": "05 · 京东×快手4.2亿特工剧", "color": "#2DD4BF", "visual": false, "title": "《重生之我在AI世界当特工》4.2 亿+ 全域战报与虚拟置景降本总账"}, {"n": 45, "pad": "45", "ch": "ch6", "chName": "06 · 丰田/宁德时代与收官总账", "color": "#34D399", "visual": true, "title": "代表作六 · 广汽丰田赛那《旅程与AI》× 宁德时代广州车展互动大片总览"}, {"n": 46, "pad": "46", "ch": "ch6", "chName": "06 · 丰田/宁德时代与收官总账", "color": "#34D399", "visual": false, "title": "广汽丰田赛那三部曲：SD 1.5 ControlNet 锁车线与动态预演工程"}, {"n": 47, "pad": "47", "ch": "ch6", "chName": "06 · 丰田/宁德时代与收官总账", "color": "#34D399", "visual": false, "title": "前端动态预演 ➔ 实拍与 AIGC 奇幻转绘成片帧级咬合实证"}, {"n": 48, "pad": "48", "ch": "ch6", "chName": "06 · 丰田/宁德时代与收官总账", "color": "#34D399", "visual": false, "title": "宁德时代广州车展：6 套奇观驾车底片标准化与 >99% 换脸工程"}, {"n": 49, "pad": "49", "ch": "ch6", "chName": "06 · 丰田/宁德时代与收官总账", "color": "#34D399", "visual": false, "title": "全册收官总账：四年半 AIGC 影视与商业视效五阶跃迁与交付全景"}];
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
      } else {
        const widths = slots.map(slot => slot.classList.contains("is-filtered-out") ? 0 : slot.firstElementChild.clientWidth);
        widths.forEach((width, i) => {
          if (width) slots[i].firstElementChild.style.setProperty("--card-scale", String(width / 1920));
        });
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
  byId("btn-print-deck").addEventListener("click", async () => { const imgs = Array.from(deck.querySelectorAll("img[loading=lazy]")); imgs.forEach(i => { i.loading = "eager"; }); await Promise.all(imgs.map(i => i.decode().catch(() => {}))); window.print(); });
  byId("btn-copy-link").addEventListener("click", async () => {
    setFragment(mode === "grid" ? gridFragment() : "#p" + META[selected - 1].pad);
    try {await navigator.clipboard.writeText(location.href); notify("已复制当前链接");}
    catch {window.prompt("复制当前链接", location.href);}
  });
  drawer.open = !compact.matches;
  if (!new URL(location.href).searchParams.has("from")) {
    try {
      const view=sessionStorage.getItem("portfolio-return-edition");
      if (view==="detail"||view==="all") {
        for(const link of document.querySelectorAll(".ui-id,.ui-nav a:first-child"))link.href="/resume/"+view+"/";
      }
    } catch {}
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

