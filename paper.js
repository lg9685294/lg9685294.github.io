window.GUIDE = {esc: function escapeHTML(value) {
  const entities = {"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"};
  return String(value ?? "").replace(/[&<>"']/g, ch => entities[ch]);
}};
(() => {
  "use strict";
  const {esc} = window.GUIDE;
  const labels = {
    work: ["工作履历", "Work Experience"], projects: ["代表项目", "Selected Projects"],
    education: ["教育背景", "Education"], contact: ["个人信息", "Information"],
    skills: ["工作技能", "Skills"], awards: ["获奖经历", "Awards"]
  };
  const contactFields = {phone:"电话",email:"邮箱",portfolio:"作品集",city:"意向城市",years:"工作年限",salary:"目前薪资",availability:"到岗时间"};
  const primaryContactKeys = ["phone","email","portfolio"];
  const metaContactKeys = ["city","years","salary","availability"];
  const levels = ["仅名称","入门","能独立使用","熟练","可指导他人","专精"];
  const example = {};
  const clean = s => typeof s === "string" ? s.trim() : "";
  const sectionHeading = key => '<h3 class="cv-heading"><b>'+labels[key][0]+'</b><span lang="en">'+labels[key][1]+'</span></h3>';
  function portfolioURL(value) {
    let url = clean(value);
    if (!url || /\s/.test(url)) return "";
    if (!/^https?:\/\//i.test(url) && /^[\w-]+(?:\.[\w-]+)+(?:[/?#]|$)/i.test(url)) url="https://"+url;
    try { const u=new URL(url); return ["https:","http:"].includes(u.protocol) ? u.href : ""; } catch { return ""; }
  }
  // Each unit keeps a section/entry heading with its first line. Only long text needs splitting.
  const block = html => ({html});
  function columns(doc, isExample) {
    const left=[],right=[],placeholders=doc.placeholders||new Set();
    const attributes=path=>' data-cv-field="'+path+'"'+(placeholders.has(path)?' data-example="true"':"");
    const tagged=(key,value)=>clean(value)?'<span'+attributes(key)+'>'+esc(clean(value))+'</span>':"";
    const line=(body,kind,path,prefix="")=>({body,kind,prefix,path,hint:placeholders.has(path),emphasis:kind==="bullet"});
    const name=clean(doc.name),role=clean(doc.title);
    if (name || role) left.push(block('<header class="cv-identity">'+(name?'<h2'+attributes("name")+'>'+esc(name)+'</h2>':'')+(role?'<div class="cv-rule"></div><p'+attributes("title")+'>'+esc(role)+'</p>':'')+'</header>'));
    if (clean(doc.summary))left.push(line(clean(doc.summary),"quote","summary"));
    for (const key of ["work","projects","education"]) {
      let pending=sectionHeading(key);
      for (const [i,entry] of (doc[key]||[]).entries()) {
        const id=key+":"+i+":";
        const heading=[tagged(id+"org",entry.org),tagged(id+"role",entry.role)].filter(Boolean).join('<span class="cv-slash"> / </span>');
        const date=clean(entry.date);
        const bulletLines=clean(entry.text).split(/\n/).map(s=>s.replace(/^\s*[•·●]\s*/u,"").trim()).filter(Boolean);
        if (!heading && !date && !bulletLines.length) continue;
        const head=pending+'<div class="cv-entry-head">'+(heading?'<h4>'+heading+'</h4>':'')+(date?'<p class="cv-date"'+attributes(id+"date")+'>'+esc(date)+'</p>':'')+'</div>';
        pending="";
        if (bulletLines.length) bulletLines.forEach((v,n)=>left.push(line(v,"bullet",id+"text",n===0?head:"")));
        else left.push(block(head));
      }
    }
    if(doc.photo)right.push(block('<figure class="cv-picture"'+attributes("photo")+'><img class="cv-photo" src="'+esc(doc.photo)+'" alt="'+(isExample||placeholders.has("photo")?"虚构示例人物的照片":"简历照片")+'">'+(placeholders.has("photo")?'<figcaption>示例照片</figcaption>':"")+'</figure>'));
    let contactHead=sectionHeading("contact");
    const renderContactValue=(key,value)=>{
      const target=key==="portfolio"?portfolioURL(value):key==="email"&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)?"mailto:"+value:"";
      const display=key==="portfolio"?value.replace(/^https?:\/\//i,"").replace(/\/$/,""):value;
      return target&&!placeholders.has(key)?'<a href="'+esc(target)+'" target="_blank" rel="noopener noreferrer">'+esc(display)+'</a>':esc(display);
    };
    const primaryItems=primaryContactKeys.map(key=>{
      const value=clean(doc[key]);if(!value)return "";
      return '<div class="cv-contact-item"'+attributes(key)+'><span>'+contactFields[key]+'</span><b>'+renderContactValue(key,value)+'</b></div>';
    }).filter(Boolean);
    const metaItems=metaContactKeys.map(key=>{
      const value=clean(doc[key]);if(!value)return "";
      const wide=Array.from(value).length>9?" cv-meta-wide":"";
      const label=key==="salary"&&doc.workView==="projection"?"期望薪资":contactFields[key];
      return '<div class="cv-meta-item'+wide+'"'+attributes(key)+'><span>'+label+'</span><b>'+esc(value)+'</b></div>';
    }).filter(Boolean);
    if(primaryItems.length){
      right.push(block(contactHead+'<div class="cv-contact-list">'+primaryItems.join("")+'</div>'));
      contactHead="";
    }
    if(metaItems.length){
      const divided=primaryItems.length?" cv-meta-divided":"";
      right.push(block(contactHead+'<div class="cv-meta-grid'+divided+'">'+metaItems.join("")+'</div>'));
      contactHead="";
    }
    let skillHead=sectionHeading("skills");
    for(const [i,skill] of (doc.skills||[]).entries()){
      const name=clean(skill.name);if(!name)continue;
      const n=Number(skill.level)||0,id="skills:"+i+":";
      right.push(block(skillHead+'<div class="cv-skill"><div'+attributes(id+"name")+'>'+esc(name)+'</div>'+(n?'<div class="cv-bar" role="img"'+attributes(id+"level")+' aria-label="'+esc(levels[n])+'"><i style="width:'+n*20+'%"></i></div>':'')+'</div>'));skillHead="";
    }
    let awardHead=sectionHeading("awards");
    for(const [i,award] of (doc.awards||[]).entries()){
      if(!clean(award.name)&&!clean(award.detail))continue;
      const id="awards:"+i+":";
      right.push(block(awardHead+'<div class="cv-award">'+(clean(award.name)?'<b'+attributes(id+"name")+'>'+esc(award.name)+'</b>':'')+(clean(award.detail)?'<p'+attributes(id+"detail")+'>'+esc(award.detail)+'</p>':'')+'</div>'));awardHead="";
    }
    if(!left.length&&!right.length)left.push(block('<div class="cv-identity cv-blank"><h2>你的姓名</h2><div class="cv-rule"></div><p>目标岗位</p></div><p class="cv-empty-note">填写内容后，这里会显示可投递的简历。</p>'));
    return {left,right};
  }
  function makePage() {
    const page=document.createElement("article"); page.className="cv-page";
    page.innerHTML='<div class="cv-main"></div><aside class="cv-rail"></aside><div class="cv-folio"></div>';
    return page;
  }
  function paintUnit(node, unit, text, continuation) {
    if (unit.html!==undefined) { node.innerHTML=unit.html;return; }
    node.innerHTML=continuation?"":unit.prefix;
    const p=document.createElement("p");
    p.className="cv-"+unit.kind+(continuation?" cv-continued":"");
    p.dataset.cvField=unit.path;if(unit.hint)p.dataset.example="true";
    const lead=unit.emphasis&&!continuation&&text.match(/^([\p{L}][^：:\n]{0,22}(?:：|:(?![\d/])))\s*/u);
    if(lead){const b=document.createElement("strong");b.textContent=lead[1];p.append(b,document.createTextNode(text.slice(lead[0].length)));}
    else p.textContent=text;
    node.append(p);
  }
  function paginate(holder, flows, createPage) {
    holder.replaceChildren(); const pages=[];
    function getPage(i) {
      if (!pages[i]) { const sheet=createPage(i); holder.append(sheet);pages.push(sheet); }
      return pages[i];
    }
    for (const [className,units] of flows) {
      let index=0,col=getPage(0).querySelector(className);
      const next=()=>{col=getPage(++index).querySelector(className);};
      for (const unit of units) {
        let remaining=unit.body||"", continued=false;
        for (;;) {
          const node=document.createElement("div");node.className="cv-unit";
          const occupied=col.childElementCount>0;
          col.append(node);paintUnit(node,unit,remaining,continued);
          if (col.scrollHeight<=col.clientHeight+1) break;
          if (occupied && (!remaining || remaining.length<280)) {node.remove();next();continue;}
          if (!remaining) break;
          const chars=Array.from(remaining); let lo=0,hi=chars.length;
          while(lo<hi) {
            const mid=Math.ceil((lo+hi)/2);
            paintUnit(node,unit,chars.slice(0,mid).join(""),continued);
            if (col.scrollHeight<=col.clientHeight+1)lo=mid;else hi=mid-1;
          }
          if (occupied && lo<(unit.prefix?36:16)) {node.remove();next();continue;}
          const count=Math.max(1,lo);
          paintUnit(node,unit,chars.slice(0,count).join(""),continued);
          remaining=chars.slice(count).join(""); if(!remaining)break;
          continued=true;next();
        }
      }
    }
    return pages;
  }
  function balanceSinglePage(sheet) {
    const sRect=sheet.getBoundingClientRect();
    if(!sRect.height||!sheet.offsetHeight)return;
    const scale=sRect.height/sheet.offsetHeight;
    const unscaledBottom=el=>(el.getBoundingClientRect().bottom-sRect.top)/scale;
    const glyphBottom=el=>{
      const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
      let lastText=null,n;
      while((n=walker.nextNode()))if(n.nodeValue.trim())lastText=n;
      if(lastText){
        const r=document.createRange();r.selectNodeContents(lastText);
        const br=r.getBoundingClientRect();
        if(br.height>0)return (br.bottom-sRect.top)/scale;
      }
      return unscaledBottom(el);
    };
    const readPadTop=(el,fallback=18)=>{
      const v=parseFloat(getComputedStyle(el).paddingTop);
      return Number.isFinite(v)?v:fallback;
    };

    const BOTTOM_INSET=11;
    const main=sheet.querySelector(".cv-main");
    if(main&&main.childElementCount>1){
      const mainBottom=unscaledBottom(main);
      const lastMain=main.lastElementChild?.lastElementChild||main.lastElementChild;
      const mSlack=Math.min(mainBottom-BOTTOM_INSET-glyphBottom(lastMain),72);
      const mHeadings=Array.from(main.querySelectorAll(".cv-heading"));
      if(mHeadings.length&&mSlack>3){
        const add=Math.min(24,mSlack/mHeadings.length);
        mHeadings.forEach(h=>{
          h.style.paddingTop=(readPadTop(h)+add).toFixed(1)+"px";
        });
        if(main.scrollHeight>main.clientHeight+1){
          const over=main.scrollHeight-main.clientHeight;
          mHeadings.forEach(h=>{
            h.style.paddingTop=Math.max(12,readPadTop(h)-over/mHeadings.length-0.5).toFixed(1)+"px";
          });
        }
      }
    }

    const rail=sheet.querySelector(".cv-rail");
    if(rail&&rail.childElementCount>1){
      const railBottom=unscaledBottom(rail);
      const awards=rail.querySelectorAll(".cv-award");
      const lastAward=awards[awards.length-1];
      if(lastAward)lastAward.style.paddingBottom="0px";
      const lastTarget=lastAward?.lastElementChild||rail.lastElementChild;
      const mainLast=main?.lastElementChild?.lastElementChild||main?.lastElementChild;
      const targetY=mainLast?Math.min(railBottom-8,Math.max(railBottom-15,glyphBottom(mainLast))):railBottom-BOTTOM_INSET;
      let slack=targetY-glyphBottom(lastTarget);

      if(slack>20&&sheet.classList.contains("cv-compact")){
        const touched=[];
        const touch=(el,fn)=>{if(!el)return;touched.push([el,el.style.cssText]);fn(el);};
        touch(rail.querySelector(".cv-contact-list"),el=>{el.style.gap="8.5px";});
        touch(rail.querySelector(".cv-meta-divided"),el=>{el.style.marginTop="11px";el.style.paddingTop="11px";});
        touch(rail.querySelector(".cv-meta-grid"),el=>{el.style.gap="9px 12px";});
        rail.querySelectorAll(".cv-skill").forEach(el=>touch(el,x=>{x.style.padding="5px 0 7px";}));
        awards.forEach((el,idx)=>touch(el,x=>{x.style.padding=idx===awards.length-1?"4px 0 0":"4px 0 8px";}));
        rail.querySelectorAll(".cv-heading").forEach(h=>touch(h,x=>{x.style.paddingBottom="10px";}));
        slack=targetY-glyphBottom(lastTarget);
        if(slack<0||rail.scrollHeight>rail.clientHeight+1){
          touched.forEach(([el,css])=>{el.style.cssText=css;});
          slack=targetY-glyphBottom(lastTarget);
        }
      }

      const headings=Array.from(rail.querySelectorAll(".cv-heading"));
      const cappedSlack=Math.min(slack,headings.length*36);
      if(headings.length&&cappedSlack>1.5){
        const weights=headings.map((_,i)=>i===0&&rail.querySelector(".cv-picture")?0.7:1);
        const wSum=weights.reduce((a,b)=>a+b,0);
        headings.forEach((h,i)=>{
          h.style.paddingTop=(readPadTop(h)+cappedSlack*(weights[i]/wSum)).toFixed(1)+"px";
        });
        if(rail.scrollHeight>rail.clientHeight+1){
          const over=rail.scrollHeight-rail.clientHeight;
          headings.forEach(h=>{
            h.style.paddingTop=Math.max(12,readPadTop(h)-over/headings.length-0.5).toFixed(1)+"px";
          });
        }
      }
    }
  }
  function build(holder, doc, isExample, caption="") {
    const parts=columns(doc,isExample),flows=[[".cv-main",parts.left],[".cv-rail",parts.right]];
    let pages=paginate(holder,flows,makePage);
    if(pages.length>1)pages=paginate(holder,flows,()=>{const sheet=makePage();sheet.classList.add("cv-compact");return sheet;});
    if(pages.length===1)balanceSinglePage(pages[0]);
    pages.forEach((p,i)=>{
      p.setAttribute("aria-label",(caption||(isExample?"排版示例":"我的简历"))+"，第 "+(i+1)+" 页");
      p.querySelector(".cv-folio").textContent=[caption,isExample?"虚构排版示例":"",pages.length>1?(i+1)+" / "+pages.length:""].filter(Boolean).join("     ·     ");
    });
    return pages;
  }
  window.ResumePaper={build,paginate,columns,example,labels,levels,contactFields};
})();

"use strict";
function createResumeDetailModel() {
  const textFields={name:"姓名",title:"求职目标",photo:"照片",city:"意向城市",phone:"电话",email:"邮箱",portfolio:"作品集",years:"工作年限",salary:"目前薪资",availability:"到岗时间",sideLabel:"页边题字",birth:"出生年月",degree:"学历",address:"居住地",about:"关于我",skillsText:"专业技能",languages:"语言能力",certificates:"技能证书",honorsText:"荣誉奖项"};
  const rowKinds=["education","work","projects"],rowKeys=["org","role","date","text"];
  const trim=value=>typeof value==="string"?value.trim():"";
  const lines=value=>trim(value).split(/\r?\n/).map(line=>line.replace(/^\s*[•·●◇]\s*/u,"").trim()).filter(Boolean);
  const hasRow=row=>rowKeys.some(key=>trim(row[key]));
  function read(value) {
    if(typeof value!=="string")throw Error("详细版字段应为文字。");
    return value;
  }
  function rows(items) {
    if(!Array.isArray(items))throw Error("详细版经历应为列表。");
    return items.map(item=>{
      if(!item||typeof item!=="object"||Array.isArray(item))throw Error("详细版经历格式有误。");
      return Object.fromEntries(rowKeys.map(key=>[key,read(item[key]??"")]));
    });
  }
  function normalize(source={}) {
    if(!source||typeof source!=="object"||Array.isArray(source))throw Error("详细版格式有误。");
    if(source.detailVersion!==undefined&&source.detailVersion!==2)throw Error("详细版数据版本无法读取。");
    const full=source.detailVersion===2,result=full?{detailVersion:2,workView:source.workView==="projection"?"projection":"current"}:{};
    for(const key of Object.keys(textFields))if(full||Object.hasOwn(source,key))result[key]=read(source[key]??"");
    for(const kind of rowKinds)if(full||Object.hasOwn(source,kind))result[kind]=rows(source[kind]??[]);
    if(result.photo&&(result.photo.length>480000||!/^data:image\/(?:jpeg|png|webp);base64,[a-z\d+/]+=*$/i.test(result.photo)))throw Error("详细版照片格式有误。");
    return result;
  }
  const blank=()=>normalize({detailVersion:2,sideLabel:"RESUME"});
  const hasContent=doc=>Object.keys(textFields).some(key=>key!=="sideLabel"&&trim(doc[key]))||rowKinds.some(kind=>doc[kind]?.some(hasRow));
  // Materialize older linked editions once. Version 2 never reads values from the brief.
  function migrate(brief,changes) {
    if(changes?.detailVersion===2){
      const extra={};
      if(!Object.hasOwn(changes,"salary")&&brief?.salary)extra.salary=brief.salary;
      if(!Object.hasOwn(changes,"availability")&&brief?.availability)extra.availability=brief.availability;
      return normalize({...changes,...extra});
    }
    const qualifications=(brief.education||[]).map(row=>trim(row.role)).join(" ");
    const degree=["博士","硕士","研究生","本科","学士","大专","专科","高中"].find(level=>qualifications.includes(level))||"";
    const doc={...brief,sideLabel:"RESUME",about:brief.summary||"",birth:"",degree,address:"",
      skillsText:(brief.skills||[]).map(s=>trim(s.name)).filter(Boolean).join("、"),languages:"",certificates:"",
      honorsText:(brief.awards||[]).map(r=>[trim(r.name),trim(r.detail)].filter(Boolean).join(" · ")).filter(Boolean).join("\n")};
    for(const kind of rowKinds)doc[kind]=rows((brief[kind]||[]).filter(hasRow));
    return normalize({...doc,...normalize(changes),detailVersion:2});
  }
  return {textFields,rowKinds,trim,lines,hasRow,normalize,blank,hasContent,migrate};
}

(() => {
  "use strict";
  const {esc}=window.GUIDE;
  const {textFields,rowKinds,trim,lines,hasRow,normalize,blank,hasContent,migrate}=createResumeDetailModel();

  const tagged=(key,value,cls="")=>trim(value)?'<span'+(cls?' class="'+cls+'"':'')+' data-cv-field="'+key+'">'+esc(value)+'</span>':"";

  function linkValue(key,value) {
    const raw=trim(value);
    if(!raw)return "";
    if(key==="email"&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw))return '<a href="mailto:'+esc(raw)+'">'+esc(raw)+'</a>';
    if(key==="portfolio"&&!/\s/.test(raw)){
      const candidate=/^https?:\/\//i.test(raw)?raw:/^[\w-]+(?:\.[\w-]+)+(?:[/?#]|$)/i.test(raw)?"https://"+raw:"";
      if(candidate){
        try{
          const u=new URL(candidate);
          const display=raw.replace(/^https?:\/\//i,"").replace(/\/$/,"");
          if(["https:","http:"].includes(u.protocol))return '<a class="dd-pf-url" href="'+esc(u.href)+'" target="_blank" rel="noopener noreferrer">'+esc(display)+'</a>';
        }catch{}
      }
    }
    return esc(raw);
  }

  // Highlight lead-in clause before colon + key quantitative metrics inline (matching Swiss editorial scanning anchors)
  const metricPattern=/((?:逾\s*)?\d[\d,.]*(?:\s*[—–-]\s*\d[\d,.]*)?\s*(?:亿\+?|万\+?|元\/分钟|元\/分|分钟|小时|集|部|套|支|条|镜|天|帧|轮|%|倍)(?:\+)?|\d+(?:\.\d+)?\s*:\s*\d+(?:\.\d+)?(?:\s*(?:压降至|压至|降至)\s*\d+(?:\.\d+)?\s*:\s*\d+(?:\.\d+)?)?|豆瓣\s*\d+(?:\.\d+)?\s*分|≥\s*\d+%|≤\s*\d+(?:\.\d+)?\s*(?:分钟|帧|天|元|CPS)|Seedance\s*2\.[05]|可灵\s*(?:1\.[56]|2\.[05](?:\s*Turbo)?|3\.0)|Veo\s*3(?:\.1)?|L0[–—-]L3)/gu;

  function richLine(raw, boldLead=true) {
    let rest=trim(raw), prefixHtml="";
    if(boldLead){
      const lead=rest.match(/^([\p{L}\d][^：:\n]{0,22}(?:：|:(?![\d/])))\s*/u);
      if(lead){
        prefixHtml='<strong>'+esc(lead[1])+'</strong>';
        rest=rest.slice(lead[0].length);
      }
    }
    const highlighted=esc(rest).replace(metricPattern,'<strong class="dd-metric">$1</strong>');
    return prefixHtml+highlighted;
  }

  function secHead(cn,num,en) {
    return '<div class="dd-sec-head"><div class="dd-sec-tag"><b>'+esc(cn)+'</b><span class="dd-sec-num">'+esc(num)+'</span></div><div class="dd-sec-rule" lang="en">'+esc(en)+'</div></div>';
  }

  function splitRailDate(rawDate) {
    const raw=trim(rawDate);
    if(!raw)return {time:"",sub:""};
    const parts=raw.split(/\s*[｜|]\s*/);
    return {time:parts[0]||"",sub:parts.slice(1).join("<br>")};
  }

  function pinyinName(name) {
    const n=trim(name);
    if(n==="李果")return "LI GUO";
    return "";
  }

  function profile(d) {
    const salaryLabel=d.workView==="projection"?"期望薪资":"目前薪资";
    const topEdu=(d.education||[]).find(hasRow);
    const degShort=(trim(d.degree)||trim(topEdu?.role).split(/[·\s]+/).pop()||"").replace(/研究生$/,"");
    const eduSummary=topEdu?[trim(topEdu.org),degShort].filter(Boolean).join(" · "):degShort;

    const row1=[
      trim(d.city)?'<span>意向城市：<strong data-cv-field="city">'+esc(trim(d.city))+'</strong></span>':"",
      trim(d.years)?'<span>工作经验：<strong data-cv-field="years">'+esc(trim(d.years))+'</strong></span>':"",
      trim(d.salary)?'<span>'+salaryLabel+'：<strong data-cv-field="salary">'+esc(trim(d.salary))+'</strong></span>':"",
      trim(d.availability)?'<span>到岗：<strong data-cv-field="availability">'+esc(trim(d.availability))+'</strong></span>':""
    ].filter(Boolean).join("");

    const row2=[
      eduSummary?'<span><strong data-cv-field="degree">'+esc(eduSummary)+'</strong></span>':"",
      trim(d.phone)?'<span>电话：<strong data-cv-field="phone">'+esc(trim(d.phone))+'</strong></span>':"",
      trim(d.email)?'<span>邮箱：<span data-cv-field="email">'+linkValue("email",d.email)+'</span></span>':""
    ].filter(Boolean).join("");

    const eyebrowText=trim(d.sideLabel)&&trim(d.sideLabel)!=="RESUME"?trim(d.sideLabel):"CURRICULUM VITAE · 2021 — 2026";
    const enName=pinyinName(d.name);
    const pfStrip=trim(d.portfolio)?'<div class="dd-portfolio-strip"><div class="dd-pf-top"><span class="dd-pf-k">作品集直达</span><span data-cv-field="portfolio">'+linkValue("portfolio",d.portfolio)+'</span></div></div>':"";
    const photo=d.photo?'<figure class="dd-portrait-frame" aria-label="形象照"><img class="dd-photo" data-cv-field="photo" src="'+esc(d.photo)+'" alt="简历照片"></figure>':"";

    return '<header class="dd-masthead'+(photo?"":" no-photo")+'"><div class="dd-masthead-info"><div>'+
      '<div class="dd-eyebrow" lang="en"><span data-cv-field="sideLabel">'+esc(eyebrowText)+'</span></div>'+
      '<div class="dd-name-line">'+(trim(d.name)?'<h2 class="dd-name" data-cv-field="name">'+esc(d.name)+'</h2>':"")+(enName?'<span class="dd-name-en" lang="en">'+enName+'</span>':"")+'</div>'+
      (trim(d.title)?'<div class="dd-role" data-cv-field="title">'+esc(d.title)+'</div>':"")+
      ((row1||row2)?'<div class="dd-meta-stack">'+(row1?'<div class="dd-meta-row">'+row1+'</div>':"")+(row2?'<div class="dd-meta-row">'+row2+'</div>':"")+'</div>':"")+
      '</div>'+pfStrip+'</div>'+photo+'</header>';
  }

  function aboutBlock(doc,num="01") {
    const aboutLines=lines(doc.about);
    if(!aboutLines.length)return null;
    const isMulti=aboutLines.length>1;
    const listHtml=isMulti
      ?'<ul class="dd-profile-points" data-cv-field="about">'+aboutLines.map(l=>'<li>'+richLine(l,true)+'</li>').join("")+'</ul>'
      :'<div class="dd-profile-copy" data-cv-field="about">'+richLine(aboutLines[0],false)+'</div>';
    return {
      html: '<section class="dd-sec">'+secHead("核心优势",num,"EXECUTIVE PROFILE")+
        '<div class="dd-profile-box"><div class="dd-rail"></div>'+
        '<div class="dd-main-col">'+listHtml+'</div></div></section>'
    };
  }

  function entryRows(units,doc,key,cn,num,en) {
    const valid=(doc[key]||[]).map((row,index)=>({row,index})).filter(x=>hasRow(x.row));
    if(!valid.length)return;
    let opening=secHead(cn,num,en);
    valid.forEach(({row,index},pos)=>{
      const id=key+":"+index+":";
      const {time,sub}=splitRailDate(row.date);
      const isFlagship=key==="projects"&&pos===0;
      const railHtml='<div class="dd-rail">'+
        (time?'<div class="dd-rail-time" data-cv-field="'+id+'date">'+esc(time)+'</div>':"")+
        (sub?'<div class="dd-rail-sub'+(isFlagship?" is-flagship":"")+'">'+sub+'</div>':"")+
        '</div>';
      const titleHtml='<div class="dd-item-title">'+tagged(id+"org",row.org,"dd-org")+tagged(id+"role",row.role,"dd-item-role")+'</div>';
      const rawLines=lines(row.text);
      let leadHtml="",bulletLines=rawLines;
      if(key==="education"){
        if(rawLines.length)leadHtml='<div class="dd-item-lead" data-cv-field="'+id+'text">'+rawLines.map(l=>esc(l)).join("<br>")+'</div>';
        bulletLines=[];
      }else if(rawLines.length&&/^(?:工具链|部门定位|业务定位|项目定位|职责定位)[：:]/u.test(rawLines[0])){
        const cleanedLead=rawLines[0].replace(/^(?:部门定位|业务定位|项目定位|职责定位)[：:]\s*/u,"");
        leadHtml='<div class="dd-item-lead">'+esc(cleanedLead)+'</div>';
        bulletLines=rawLines.slice(1);
      }
      const pointsHtml=bulletLines.length
        ?'<ul class="dd-points" data-cv-field="'+id+'text">'+bulletLines.map(l=>'<li>'+richLine(l,true)+'</li>').join("")+'</ul>'
        :"";
      const rowCls="dd-grid-row"+(isFlagship?" is-flagship-row":"")+(pos===valid.length-1?" is-last-row":"");
      units.push({
        html: (opening?'<div class="dd-sec-open">'+opening+'</div>':"")+
          '<article class="'+rowCls+'">'+railHtml+'<div class="dd-main-col">'+titleHtml+leadHtml+pointsHtml+'</div></article>'
      });
      opening="";
    });
  }

  function capabilityRows(units,doc,num="04") {
    const rows=[];
    const skillLines=lines(doc.skillsText);
    if(skillLines.length>1){
      skillLines.forEach((line,idx)=>{
        const m=line.match(/^([^：:\n]{2,10})[：:]\s*(.*)$/u);
        const label=m?m[1]:(idx===0?"核心技术":"制片与后期");
        const body=m?m[2]:line;
        rows.push('<div class="dd-skill-row"><div class="dd-rail-label">'+esc(label)+'</div><div class="dd-skill-text" data-cv-field="skillsText">'+richLine(body,false)+'</div></div>');
      });
    }else if(skillLines.length===1){
      rows.push('<div class="dd-skill-row"><div class="dd-rail-label">专业技能</div><div class="dd-skill-text" data-cv-field="skillsText">'+richLine(skillLines[0],false)+'</div></div>');
    }
    for(const [key,label] of [["languages","语言能力"],["certificates","技能证书"]]){
      const vals=lines(doc[key]);
      if(vals.length)rows.push('<div class="dd-skill-row"><div class="dd-rail-label">'+label+'</div><div class="dd-skill-text" data-cv-field="'+key+'">'+esc(vals.join("；"))+'</div></div>');
    }
    const honorLines=lines(doc.honorsText);
    if(honorLines.length){
      rows.push('<div class="dd-skill-row"><div class="dd-rail-label">荣誉奖项</div><div class="dd-skill-text" data-cv-field="honorsText">'+esc(honorLines.join(" ｜ ").replace(/[；;。]+$/u,""))+'</div></div>');
    }
    if(!rows.length)return;
    units.push({
      html: '<section class="dd-sec dd-cap-sec">'+secHead("专业能力",num,"CAPABILITIES & HONORS")+rows.join("")+'</section>'
    });
  }

  function contentUnits(doc) {
    const units=[{html:profile(doc)}];
    const ab=aboutBlock(doc,"01");
    if(ab)units.push(ab);
    const hasProjects=(doc.projects||[]).some(hasRow);
    entryRows(units,doc,"work","工作经历","02","WORK EXPERIENCE");
    if(hasProjects)entryRows(units,doc,"projects","核心项目","03","SELECTED PROJECTS");
    capabilityRows(units,doc,hasProjects?"04":"03");
    entryRows(units,doc,"education","教育背景",hasProjects?"05":"04","EDUCATION");
    return units;
  }

  function build(holder,doc,caption="") {
    const runningLeft=[trim(doc.name),trim(doc.title)].filter(Boolean).join("  ·  ");

    function makeSheet(i) {
      const page=document.createElement("article");
      page.className="cv-page cv-detail"+(i>0?" is-continuation":"");
      const headBar=i>0&&runningLeft
        ?'<header class="dd-running-head"><span>'+esc(runningLeft)+'</span><span lang="en">PAGE 0'+(i+1)+'</span></header>'
        :"";
      page.innerHTML=headBar+'<div class="dd-body"></div><div class="cv-folio"></div>';
      return page;
    }

    const pages=window.ResumePaper.paginate(holder,[[".dd-body",contentUnits(doc)]],makeSheet);

    pages.forEach((p,i)=>{
      p.setAttribute("aria-label","详细版，第 "+(i+1)+" 页");
      p.querySelector(".cv-folio").textContent=[caption,pages.length>1?"PAGE 0"+(i+1)+" / 0"+pages.length:""].filter(Boolean).join(" · ");
    });
    return pages;
  }

  function assemble(brief,details,caption="") {
    const pages=[...brief,...details];
    details.forEach((page,i)=>{
      const number=brief.length+i+1;
      page.setAttribute("aria-label","整套简历，第 "+number+" 页");
      page.querySelector(".cv-folio").textContent=[caption,number+" / "+pages.length].filter(Boolean).join(" · ");
    });
    return pages;
  }

  window.ResumeDetail={normalize,blank,hasContent,migrate,build,assemble,contentUnits,textFields,rowKinds,hasRow};
})();
