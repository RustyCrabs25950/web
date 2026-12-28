(function () {
  "use strict";
  const data = window.RC_CONTENT || {};
  const menu = document.querySelector(".menu-toggle"), nav = document.querySelector(".nav");
  if(menu && nav){
    menu.addEventListener("click", () => {
      const open = !nav.classList.contains("open");
      nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", String(open));
      menu.textContent = open ? "Close ✕" : "Menu ☰";
    });
    nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="Menu ☰";}));
    document.addEventListener("keydown", e=>{if(e.key==="Escape" && nav.classList.contains("open")){nav.classList.remove("open"); menu.setAttribute("aria-expanded","false");menu.textContent="Menu ☰";menu.focus();}});
  }
  document.querySelectorAll("[data-year]").forEach(el=>el.textContent=String(new Date().getFullYear()));
  function node(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el;}
  function safeUrl(value){if(typeof value!=="string"||!value.trim())return "";try{const u=new URL(value,location.href);return ["https:","http:","file:"].includes(u.protocol)?value:"";}catch{return "";}}
  function link(url,label,cls){const a=node("a",cls,label);const good=safeUrl(url);if(!good)return null;a.href=good;if(/^https?:\/\//i.test(good)){a.target="_blank";a.rel="noopener noreferrer";}return a;}
  function getSorted(arr){return (Array.isArray(arr)?arr:[]).filter(x=>x && /^\d{4}-\d{2}-\d{2}$/.test(x.date||"") && x.title && !Number.isNaN(new Date(x.date+"T12:00:00").getTime())).slice().sort((a,b)=>b.date.localeCompare(a.date));}
  function displayDate(d){return new Date(d+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});}
  function addImage(parent,r){const url=safeUrl(r.image);if(!url)return;const img=node("img");img.src=url;img.alt=r.alt||r.title||r.name||"Rusty Crabs photograph";img.loading="lazy";parent.append(img);}
  const indexUrl=safeUrl(data.videoIndexUrl);
  document.querySelectorAll("[data-video-index]").forEach(a=>{if(indexUrl)a.href=indexUrl;});
  function renderRecords(el,arr,limit){
    const entries=getSorted(arr);
    const kind=el.dataset.records;
    const empty=node("div","empty");
    empty.append(node("p","",kind==="outreach"?"No activity reports posted yet.":"No build log entries yet. New notes will be posted about every two weeks."));
    if(!entries.length){el.replaceChildren(empty);return;}
    function paint(items){
      el.replaceChildren();
      if(!items.length){el.append(node("p","empty","No entries in this category."));return;}
      items.slice(0,limit||items.length).forEach(r=>{
        const article=node("article","record"), dateCol=node("div"), time=node("time","",displayDate(r.date));
        time.dateTime=r.date;dateCol.append(time);
        const body=node("div");
        if(kind!=="updates" && r.category)body.append(node("span","pill",r.category));
        body.append(node("h3","",r.title));
        const meta=[r.location,r.participants,r.duration].filter(Boolean);
        if(meta.length)body.append(node("p","record-meta",meta.join(" · ")));
        body.append(node("p","",r.summary||""));
        if(r.next){const next=node("p","next");next.append(node("strong","","Next: "),document.createTextNode(r.next));body.append(next);}
        addImage(body,r);
        if(Array.isArray(r.photos)&&r.photos.length){
          const photos=node("div","record-photos");
          r.photos.forEach(p=>addImage(photos,p));
          if(photos.childElementCount)body.append(photos);
        }
        function appendVideo(parent,clip){
          const videoUrl=safeUrl(clip.video);if(!videoUrl)return;
          const video=node("video","record-video");
          video.src=videoUrl;video.controls=true;video.preload="metadata";video.playsInline=true;
          video.setAttribute("aria-label",clip.videoLabel||r.title||"Build log video");
          const fallback=link(videoUrl,"Open video","textlink");if(fallback)video.append(fallback);
          parent.append(video);
        }
        appendVideo(body,r);
        if(Array.isArray(r.videos)&&r.videos.length){
          const gallery=node("div","record-videos");
          r.videos.forEach(clip=>appendVideo(gallery,clip));
          if(gallery.childElementCount)body.append(gallery);
        }
        const a=link(r.link,r.linkLabel||"More details →","textlink");if(a)body.append(a);
        article.append(dateCol,body);el.append(article);
      });
    }
    paint(entries);
    const filter=document.querySelector('[data-filter="'+kind+'"]');
    if(kind!=="updates" && filter && !limit && entries.length>1){
      const select=filter.querySelector("select");const categories=[...new Set(entries.map(r=>r.category).filter(Boolean))].sort();
      if(categories.length>1){categories.forEach(c=>{const o=node("option","",c);o.value=c;select.append(o);});filter.hidden=false;select.addEventListener("change",()=>paint(select.value==="all"?entries:entries.filter(r=>r.category===select.value)));}
    }
  }
  document.querySelectorAll("[data-records]").forEach(el=>renderRecords(el,data[el.dataset.records],Number(el.dataset.limit)||0));
  const season=document.body.dataset.season;
  if(season){
    const s=(data.seasons||{})[season]||{};
    const desc=document.querySelector("[data-season-summary]");
    if(desc && s.summary)desc.textContent=s.summary;
    const results=document.querySelector("[data-achievements]");
    if(results && Array.isArray(s.achievements) && s.achievements.length){const list=node("ul");s.achievements.forEach(a=>list.append(node("li","",a)));results.replaceChildren(list);}
    const gallery=document.querySelector("[data-gallery]");
    if(gallery && Array.isArray(s.photos) && s.photos.length){
      gallery.replaceChildren();gallery.className="gallery";
      s.photos.forEach(p=>{const figure=node("figure");addImage(figure,p);if(p.caption)figure.append(node("figcaption","",p.caption));if(figure.querySelector("img"))gallery.append(figure);});
    }
  }
  // Optional public photography and engineering material.
  function showPhoto(el, photo, cls){
    if(!el||!photo||!safeUrl(photo.image))return;
    const caption=el.querySelector("figcaption");el.replaceChildren();addImage(el,photo);if(caption)el.append(caption);el.hidden=false;
    if(cls)el.classList.add(cls);
  }
  showPhoto(document.querySelector("[data-home-photo]"),data.homePhoto,"photo-filled");
  showPhoto(document.querySelector("[data-team-photo]"),data.teamPhoto);
  document.querySelectorAll("[data-season-tile]").forEach(el=>{
    const s=(data.seasons||{})[el.dataset.seasonTile]||{};
    if(!safeUrl(s.thumbnail))return;
    const img=node("img","tile-image");img.alt="";img.src=s.thumbnail;img.loading="lazy";
    el.prepend(img);el.classList.add("photo-filled");
  });
  if(season){
    const s=(data.seasons||{})[season]||{};
    document.querySelectorAll("[data-season-field]").forEach(el=>{
      const value=s[el.dataset.seasonField];
      if(typeof value==="string"&&value.trim())el.textContent=value;
    });
    showPhoto(document.querySelector("[data-robot-photo]"),{image:s.robotPhoto,alt:"Rusty Crabs season robot"});
    const portfolio=document.querySelector("[data-season-portfolio]");
    if(portfolio){const a=link(s.portfolioUrl,"Engineering portfolio ↗","btn btn-outline");if(a)portfolio.append(a);}
  }
  const resourceList=document.querySelector("[data-resource-list]");
  if(resourceList&&Array.isArray(data.resources)&&data.resources.length){
    resourceList.replaceChildren();
    data.resources.forEach(r=>{const a=link(r.url,"","");if(!a)return;a.append(node("strong","",r.title||"Resource"),node("span","",r.description||""));resourceList.append(a);});
  }
  const impact=document.querySelector("[data-impact]");
  if(impact&&Array.isArray(data.outreachImpact)&&data.outreachImpact.length){
    impact.hidden=false;data.outreachImpact.forEach(r=>{const card=node("div","impact-card");card.append(node("strong","",String(r.value)),node("span","",r.label));impact.append(card);});
  }
  const roster=document.querySelector("[data-roster]");
  if(roster && Array.isArray(data.teamMembers)&&data.teamMembers.length){
    roster.replaceChildren();
    data.teamMembers.forEach(r=>{const card=node("article","info-card team-card");addImage(card,r);card.append(node("h3","",r.name||"Team member"),node("span","eyebrow",r.role||""));if(r.bio)card.append(node("p","",r.bio));roster.append(card);});
  }
  const sponsors=document.querySelector("[data-sponsors]");
  if(sponsors && Array.isArray(data.sponsors)&&data.sponsors.length){
    sponsors.replaceChildren();sponsors.className="grid-three";
    data.sponsors.forEach(s=>{const card=node("article","info-card");const title=node("h3");const a=link(s.url,s.name);title.append(a||document.createTextNode(s.name||"Sponsor"));card.append(title);if(s.description)card.append(node("p","",s.description));sponsors.append(card);});
  }
})();
