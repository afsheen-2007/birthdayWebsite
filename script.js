/* =====================================================================
   BIRTHDAY SURPRISE — script.js  (Vanilla JS, no dependencies)
   ---------------------------------------------------------------------
   Sections:
   1) DEFAULT CONFIG      – all editable content lives here / localStorage
   2) STATE + STORAGE     – load & save customization
   3) RENDERERS           – build each section from config
   4) THEME + APPEARANCE  – themes, fonts, accent, speed, visibility
   5) SETTINGS PANEL      – bind the no-code customization UI
   6) INTERACTIONS        – nav, reveal, countdown, lightbox, player
   7) EFFECTS             – sparkles, confetti, fireworks, hearts
   8) INIT
   ===================================================================== */

/* ---------- 1. DEFAULT CONFIG ----------
   All editable content lives in config.js (window.GIFT_CONFIG).
   Edit that file to customise the gift. The fallback below is only used
   if config.js failed to load, so the site never breaks. */
const FALLBACK = {
  theme: "pink",
  fontStyle: "classic",
  accent: "",
  animSpeed: 1,
  recipientName: "Beautifull",
  senderName: "Someone Who Believes in You",
  birthdayDate: "2007-11-13",
  heroEyebrow: "A little surprise, just for you",
  heroTitle: "Happy Birthday",
  subtitle: "Today the world is a little brighter — because it's the day you came into it.",
  letterGreeting: "My dearest,",
  letterBody:
     "Happy Birthday! 🎉.\n\nI don't think words can fully express how grateful I am to have you in my life, but today is a good day to try.\n\nYou have this incredible way of making people feel comfortable, supported, and understood. Your kindness, your strength, and the way you care for others are some of the many reasons you're so special.\n\nI truly admire how hardworking and determined you are. Even when things don't go as planned, you never stop trying. I hope you always remember how capable you are, because sometimes I think you underestimate yourself more than you should.\n\nAs you step into another year, I wish you endless happiness, good health, unforgettable memories, and every success you've been working so hard for. I hope you never lose your beautiful smile or the kind heart that makes you who you are.\n\nThank you for being such an amazing person. Life feels a little brighter because you're in it.\n\nHappy Birthday once again. May this year be filled with moments that make you smile, dreams that come true, and people who remind you how loved and appreciated you are.With all my best wishes,❤️\n\nHappy Birthday.",
  trackTitle: "Birthday Melody",
  audioSrc: "audio/birthday.mp3",
  portrait: "images/portrait.jpg",
  photos: [
    "images/photo1.jpeg", "images/photo2.jpeg", "images/photo3.jpeg",
    "images/photo4.jpeg", "images/photo5.jpeg", "images/photo6.jpeg"
  ],
  timeline: [], reasons: [], wall: [], quotes: [],
  hidden: {}
};
const DEFAULTS = { ...FALLBACK, ...(window.GIFT_CONFIG || {}) };

const SECTIONS = ["gallery","timeline","reasons","wall","letter","quotes","celebration"];
const THEMES = [
  { id:"pink",  label:"Elegant Pink",   colors:["#e8628a","#ffb3c9"] },
  { id:"blue",  label:"Royal Blue",     colors:["#3b6fe0","#8fb4ff"] },
  { id:"gold",  label:"Black & Gold",   colors:["#0e0d0b","#d9b45b"] },
  { id:"purple",label:"Purple Dream",   colors:["#8a4fe0","#c9a8ff"] },
  { id:"white", label:"Minimal White",  colors:["#111111","#e5e5e2"] }
];

/* ---------- 2. STATE + STORAGE ---------- */
const KEY = "birthday-surprise-config";
let config = load();

function load(){
  try{
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved ? { ...structuredClone(DEFAULTS), ...saved } : structuredClone(DEFAULTS);
  }catch{ return structuredClone(DEFAULTS); }
}
function save(){
  try{
    localStorage.setItem(KEY, JSON.stringify(config));
    return true;
  }catch(err){
    console.error("Save failed:", err);
    return false;
  }
}

/* ---------- IMAGE HELPERS: fallback + auto resize/compress ---------- */
// Soft gradient placeholder shown when an image is missing or broken.
const IMG_FALLBACK =
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800'>
      <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stop-color='#2a2340'/><stop offset='1' stop-color='#4a2b4d'/>
      </linearGradient></defs>
      <rect width='100%' height='100%' fill='url(#g)'/>
      <text x='50%' y='48%' fill='#ffd9ec' font-size='90' text-anchor='middle' font-family='serif'>❤</text>
      <text x='50%' y='62%' fill='#ffffffaa' font-size='30' text-anchor='middle' font-family='sans-serif'>Add a photo</text>
    </svg>`);

// Attach a one-time error handler so broken sources swap to the placeholder.
function withFallback(img){
  if(!img) return img;
  img.addEventListener("error", function onErr(){
    if(img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "1";
    img.src = IMG_FALLBACK;
  });
  return img;
}

// Resize + compress an uploaded File to a small JPEG data URL to avoid quota issues.
function compressImage(file, { maxDim = 1400, quality = 0.82 } = {}){
  return new Promise((resolve)=>{
    if(!file || !file.type || !file.type.startsWith("image/")){ resolve(null); return; }
    const reader = new FileReader();
    reader.onload = ()=>{
      const img = new Image();
      img.onload = ()=>{
        let { width:w, height:h } = img;
        if(w > maxDim || h > maxDim){
          const scale = Math.min(maxDim/w, maxDim/h);
          w = Math.round(w*scale); h = Math.round(h*scale);
        }
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        try{ resolve(canvas.toDataURL("image/jpeg", quality)); }
        catch{ resolve(reader.result); } // fallback to raw if canvas is tainted
      };
      img.onerror = ()=> resolve(null);
      img.src = reader.result;
    };
    reader.onerror = ()=> resolve(null);
    reader.readAsDataURL(file);
  });
}

/* ---------- 3. RENDERERS ---------- */
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];

function renderText(){
  $$("[data-key]").forEach(el=>{
    const k = el.dataset.key;
    if(config[k] !== undefined) el.textContent = config[k];
  });
  $("#trackTitle").textContent = config.trackTitle;
  const portrait = $("#heroPortrait");
  if(portrait){ withFallback(portrait); if(config.portrait) portrait.src = config.portrait; }
}

function renderGallery(){
  const grid = $("#galleryGrid");
  grid.innerHTML = "";
  config.photos.forEach((src,i)=>{
    const d = document.createElement("div");
    d.className = "gallery__item reveal";
    d.innerHTML = `<img src="${src}" alt="Memory ${i+1}" loading="lazy" />`;
    withFallback(d.querySelector("img"));
    d.addEventListener("click",()=>openLightbox(i));
    grid.appendChild(d);
  });
}

function renderTimeline(){
  $("#timelineList").innerHTML = config.timeline.map(t=>`
    <div class="tl-item reveal">
      <div class="tl-item__dot">${t.icon||"✦"}</div>
      <div class="tl-item__card">
        <p class="tl-item__date">${t.date||""}</p>
        <h3 class="tl-item__title">${t.title||""}</h3>
        <p class="tl-item__text">${t.text||""}</p>
      </div>
    </div>`).join("");
}

function renderReasons(){
  $("#reasonsGrid").innerHTML = config.reasons.map(r=>`
    <div class="reason reveal">
      <span class="reason__icon">${r.icon||"💝"}</span>
      <h3 class="reason__title">${r.title||""}</h3>
      <p class="reason__text">${r.text||""}</p>
    </div>`).join("");
}

function renderWall(){
  $("#wallGrid").innerHTML = config.wall.map(n=>`
    <div class="note reveal">${n.text}<span>${n.by||""}</span></div>`).join("");
}

function renderQuotes(){
  $("#quotesGrid").innerHTML = config.quotes.map(q=>`
    <figure class="quote reveal"><p>${q.text}</p><cite>${q.by||""}</cite></figure>`).join("");
}

function renderAll(){
  renderText(); renderGallery(); renderTimeline();
  renderReasons(); renderWall(); renderQuotes();
  applyAppearance(); applyVisibility(); observeReveals();
}

/* ---------- 4. THEME + APPEARANCE ---------- */
function applyAppearance(){
  document.documentElement.setAttribute("data-theme", config.theme);
  document.body.classList.remove("font-classic","font-modern","font-script");
  document.body.classList.add("font-"+config.fontStyle);
  document.documentElement.style.setProperty("--speed", config.animSpeed);
  if(config.accent){
    document.documentElement.style.setProperty("--accent", config.accent);
  }else{
    document.documentElement.style.removeProperty("--accent");
  }
  const meta = $('meta[name="theme-color"]');
  if(meta) meta.content = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
}

function applyVisibility(){
  SECTIONS.forEach(id=>{
    const el = $("#"+ (id==="celebration"?"celebration":id));
    if(el) el.dataset.hidden = !!config.hidden[id];
  });
}

/* ---------- 5. SETTINGS PANEL ---------- */
function buildPanel(){
  // Theme swatches
  const sw = $("#themeSwatches");
  sw.innerHTML = THEMES.map(t=>`
    <button class="swatch ${t.id===config.theme?"active":""}" data-theme-id="${t.id}"
      title="${t.label}" style="background:linear-gradient(135deg,${t.colors[0]},${t.colors[1]})"></button>`).join("");
  $$(".swatch",sw).forEach(b=>b.addEventListener("click",()=>{
    config.theme = b.dataset.themeId;
    config.accent = ""; // reset custom accent when switching theme
    $$(".swatch").forEach(x=>x.classList.remove("active"));
    b.classList.add("active");
    applyAppearance(); syncInputs();
  }));

  // Section toggles
  $("#sectionToggles").innerHTML = SECTIONS.map(id=>`
    <label class="toggle-row">${id.charAt(0).toUpperCase()+id.slice(1)}
      <input type="checkbox" data-toggle="${id}" ${config.hidden[id]?"":"checked"} /></label>`).join("");
  $$("[data-toggle]").forEach(cb=>cb.addEventListener("change",()=>{
    config.hidden[cb.dataset.toggle] = !cb.checked;
    applyVisibility();
  }));

  // Text/select/color/range inputs
  $$("[data-set]").forEach(inp=>{
    inp.addEventListener("input",()=>{
      const k = inp.dataset.set;
      if(k==="quotesText"){
        config.quotes = inp.value.split("\n").filter(Boolean)
          .map(line=>{ const [text,by]=line.split("|"); return {text:text.trim(),by:(by||"").trim()}; });
        renderQuotes(); observeReveals(); return;
      }
      config[k] = inp.type==="range" ? parseFloat(inp.value) : inp.value;
      if(k==="animSpeed") $("#speedLabel").textContent = config.animSpeed+"x";
      if(k==="accent"||k==="fontStyle"||k==="animSpeed") applyAppearance();
      else renderText();
    });
  });

  syncInputs();
}

function syncInputs(){
  $$("[data-set]").forEach(inp=>{
    const k = inp.dataset.set;
    if(k==="quotesText"){ inp.value = config.quotes.map(q=>`${q.text} | ${q.by}`).join("\n"); return; }
    if (config[k] !== undefined) {

    if (inp.type === "color") {
        inp.value = config[k] || "#ff5d9e";
    } else {
        inp.value = config[k];
    }

   }
  });
  $("#speedLabel").textContent = config.animSpeed+"x";
  renderPanelThumbs();
}

function renderPanelThumbs(){
  $("#panelThumbs").innerHTML = config.photos.map(p=>`<img src="${p}" alt="thumb" />`).join("");
  $$("#panelThumbs img").forEach(withFallback);
}

function bindPanelActions(){
  $("#openSettings").addEventListener("click",openPanel);
  $("#closeSettings").addEventListener("click",closePanel);
  $("#panelOverlay").addEventListener("click",closePanel);

  $("#saveSettings").addEventListener("click",()=>{
    if(save()){
      renderAll();
      flash("Saved! Your gift is ready 💝");
      closePanel();
    }else{
      flash("Couldn't save — try fewer/smaller photos ⚠️");
    }
  });
  $("#resetSettings").addEventListener("click",()=>{
    if(confirm("Reset all customization to defaults?")){
      config = structuredClone(DEFAULTS);
      localStorage.removeItem(KEY);
      renderAll(); buildPanel();
    }
  });

  // Photo upload (base64 -> persists in config)
  $("#photoUpload").addEventListener("change",async e=>{
    const files = [...e.target.files];
    if(!files.length) return;
    flash("Optimizing photos… ⏳");
    for(const f of files){
      const data = await compressImage(f);
      if(data) config.photos.push(data);
    }
    renderGallery(); renderPanelThumbs(); observeReveals();
    if(save()) flash("Photos added & saved ✅");
    else flash("Added, but storage is full — use fewer/smaller photos ⚠️");
    e.target.value = "";
  });

  // Audio upload
  $("#audioUpload").addEventListener("change",e=>{
    const f = e.target.files[0]; if(!f) return;
    const r = new FileReader();
    r.onload = ()=>{ config.audioSrc = r.result; $("#audio").src = r.result; flash("Music loaded 🎵"); };
    r.readAsDataURL(f);
  });
}

function openPanel(){ syncInputs(); $("#settingsPanel").classList.add("open"); $("#panelOverlay").classList.add("open"); }
function closePanel(){ $("#settingsPanel").classList.remove("open"); $("#panelOverlay").classList.remove("open"); }

/* ---------- 6. INTERACTIONS ---------- */
// Nav shadow on scroll
function bindNav(){
  const nav = $("#nav");
  const onScroll = ()=> nav.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll",onScroll,{passive:true}); onScroll();
}

// Reveal-on-scroll
let io;
function observeReveals(){
  if(io) io.disconnect();
  io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
  },{ threshold:.12 });
  $$(".reveal").forEach(el=>io.observe(el));
}

// Countdown / age display
function bindCountdown(){
  const box = $("#countdown");
  function tick(){
    if(!config.birthdayDate){ box.innerHTML=""; return; }
    const now = new Date();
    const [y,m,d] = config.birthdayDate.split("-").map(Number);
    let next = new Date(now.getFullYear(), m-1, d);
    if(next < now) next = new Date(now.getFullYear()+1, m-1, d);
    const diff = next - now;
    const isToday = now.getMonth()===m-1 && now.getDate()===d;
    if(isToday){ box.innerHTML = `<div class="count-box"><b>🎉</b><span>It's Today!</span></div>`; return; }
    const days = Math.floor(diff/864e5);
    const hrs = Math.floor(diff%864e5/36e5);
    const mins = Math.floor(diff%36e5/6e4);
    const secs = Math.floor(diff%6e4/1e3);
    box.innerHTML = [[days,"Days"],[hrs,"Hours"],[mins,"Mins"],[secs,"Secs"]]
      .map(([v,l])=>`<div class="count-box"><b>${v}</b><span>${l}</span></div>`).join("");
  }
  tick(); setInterval(tick,1000);
}

// Lightbox
let lbIndex = 0;
function openLightbox(i){ lbIndex=i; showLightbox(); $("#lightbox").classList.add("open"); }
function showLightbox(){ const el = $("#lightboxImg"); withFallback(el); el.src = config.photos[lbIndex] || IMG_FALLBACK; }
function bindLightbox(){
  $("#lightboxClose").addEventListener("click",()=>$("#lightbox").classList.remove("open"));
  $("#lightbox").addEventListener("click",e=>{ if(e.target.id==="lightbox") $("#lightbox").classList.remove("open"); });
  $("#lightboxPrev").addEventListener("click",()=>{ lbIndex=(lbIndex-1+config.photos.length)%config.photos.length; showLightbox(); });
  $("#lightboxNext").addEventListener("click",()=>{ lbIndex=(lbIndex+1)%config.photos.length; showLightbox(); });
  document.addEventListener("keydown",e=>{
    if(!$("#lightbox").classList.contains("open")) return;
    if(e.key==="Escape") $("#lightbox").classList.remove("open");
    if(e.key==="ArrowLeft") $("#lightboxPrev").click();
    if(e.key==="ArrowRight") $("#lightboxNext").click();
  });
}

// Music player
function bindPlayer(){

    const audio = document.getElementById("audio");
    const toggle = document.getElementById("playToggle");
    const prog = document.getElementById("progress");
    const vol = document.getElementById("volume");

    // Set the music file
    audio.src = "audio/birthday.mp3";

    document.getElementById("trackTitle").textContent = "Birthday Melody";

    audio.load();
    audio.volume = 0.7;

    toggle.addEventListener("click", () => {

        if(audio.paused){
            audio.play();
            toggle.textContent = "⏸";
        }else{
            audio.pause();
            toggle.textContent = "▶";
        }

    });

    audio.addEventListener("timeupdate", () => {
        if(audio.duration){
            prog.value = (audio.currentTime / audio.duration) * 100;
        }
    });

    prog.addEventListener("input", () => {
        if(audio.duration){
            audio.currentTime = (prog.value / 100) * audio.duration;
        }
    });

    vol.addEventListener("input", () => {
        audio.volume = vol.value / 100;
    });

}

/* ---------- 7. EFFECTS ---------- */
// Ambient sparkles (canvas)
function initSparkles(){
  const c = $("#sparkle-canvas"), ctx = c.getContext("2d");
  let parts=[];
  function resize(){ c.width=innerWidth; c.height=innerHeight; }
  resize(); addEventListener("resize",resize);
  for(let i=0;i<60;i++) parts.push(makeP());
  function makeP(){ return { x:Math.random()*innerWidth, y:Math.random()*innerHeight, r:Math.random()*1.8+0.4, s:Math.random()*0.4+0.1, a:Math.random() }; }
  function loop(){
    ctx.clearRect(0,0,c.width,c.height);
    const col = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()||"#fff";
    parts.forEach(p=>{
      p.y -= p.s; p.a += 0.02;
      if(p.y<0){ p.y=innerHeight; p.x=Math.random()*innerWidth; }
      ctx.globalAlpha = 0.4+Math.sin(p.a)*0.4;
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7); ctx.fill();
    });
    ctx.globalAlpha=1; requestAnimationFrame(loop);
  }
  loop();
}

// Confetti + fireworks on the FX canvas
const fx = { c:null, ctx:null, items:[], running:false };
function initFX(){
  fx.c = $("#fx-canvas"); fx.ctx = fx.c.getContext("2d");
  const resize=()=>{ fx.c.width=innerWidth; fx.c.height=innerHeight; };
  resize(); addEventListener("resize",resize);
}
function palette(){
  const cs = getComputedStyle(document.documentElement);
  return [cs.getPropertyValue("--accent"),cs.getPropertyValue("--accent-2"),cs.getPropertyValue("--gold"),"#ffffff"].map(s=>s.trim());
}
function confettiBurst(count=160){
  const cols=palette();
  for(let i=0;i<count;i++){
    fx.items.push({ type:"c", x:innerWidth/2, y:innerHeight/3,
      vx:(Math.random()-0.5)*14, vy:Math.random()*-14-4,
      g:0.3, size:Math.random()*8+4, col:cols[i%cols.length],
      rot:Math.random()*6, vr:(Math.random()-0.5)*0.4, life:1 });
  }
  runFX();
}
function firework(x,y){
  const cols=palette();
  for(let i=0;i<50;i++){
    const a=(Math.PI*2*i)/50, sp=Math.random()*4+2;
    fx.items.push({ type:"f", x,y, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp, g:0.04, size:Math.random()*3+2, col:cols[i%cols.length], life:1 });
  }
}
function fireworksShow(){
  let n=0; const t=setInterval(()=>{ firework(Math.random()*innerWidth, Math.random()*innerHeight*0.5+40); if(++n>6) clearInterval(t); },350);
  runFX();
}
function heartsFloat(){
  const cols=palette();
  for(let i=0;i<24;i++){
    fx.items.push({ type:"h", x:Math.random()*innerWidth, y:innerHeight+20,
      vx:(Math.random()-0.5)*1.5, vy:-(Math.random()*2+1.5), g:0, size:Math.random()*16+12, col:cols[i%cols.length], life:1 });
  }
  runFX();
}
function runFX(){
  if(fx.running) return; fx.running=true;
  (function loop(){
    fx.ctx.clearRect(0,0,fx.c.width,fx.c.height);
    fx.items.forEach(p=>{
      p.vy+=p.g; p.x+=p.vx; p.y+=p.vy;
      if(p.type==="f"){ p.life-=0.012; p.vx*=0.98; p.vy*=0.98; }
      if(p.type==="h"){ p.life-=0.008; }
      if(p.type==="c"){ p.rot+=p.vr; }
      fx.ctx.globalAlpha=Math.max(p.life,0);
      fx.ctx.fillStyle=p.col;
      if(p.type==="h"){ drawHeart(fx.ctx,p.x,p.y,p.size); }
      else if(p.type==="c"){
        fx.ctx.save(); fx.ctx.translate(p.x,p.y); fx.ctx.rotate(p.rot);
        fx.ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*0.5); fx.ctx.restore();
      } else { fx.ctx.beginPath(); fx.ctx.arc(p.x,p.y,p.size,0,7); fx.ctx.fill(); }
    });
    fx.ctx.globalAlpha=1;
    fx.items = fx.items.filter(p=> p.life>0 && p.y < innerHeight+40 || (p.type!=="c" && p.life>0));
    if(fx.items.length){ requestAnimationFrame(loop); } else { fx.running=false; fx.ctx.clearRect(0,0,fx.c.width,fx.c.height); }
  })();
}
function drawHeart(ctx,x,y,s){
  ctx.save(); ctx.translate(x,y); ctx.scale(s/30,s/30); ctx.beginPath();
  ctx.moveTo(0,0); ctx.bezierCurveTo(-15,-12,-15,-28,0,-20);
  ctx.bezierCurveTo(15,-28,15,-12,0,0); ctx.fill(); ctx.restore();
}

// Wish button celebration
function bindWish(){
  $("#wishBtn").addEventListener("click",()=>{
    confettiBurst(); fireworksShow(); heartsFloat();
    const msg = $("#wishMsg");
    msg.textContent = `Wishing you the happiest birthday, ${config.recipientName}! 🎂✨`;
    msg.classList.add("show");
  });
}

/* Toast */
let flashTimer;
function flash(text){
  let t = $("#toast");
  if(!t){ t=document.createElement("div"); t.id="toast"; document.body.appendChild(t);
    Object.assign(t.style,{position:"fixed",bottom:"84px",left:"50%",transform:"translateX(-50%)",
      background:"var(--accent)",color:"#fff",padding:".7rem 1.3rem",borderRadius:"100px",
      zIndex:9999,fontSize:".85rem",fontWeight:"600",boxShadow:"var(--shadow-soft)",
      opacity:0,transition:"opacity .3s"}); }
  t.textContent=text; t.style.opacity=1;
  clearTimeout(flashTimer); flashTimer=setTimeout(()=>t.style.opacity=0,2200);
}

/* ---------- 8. INIT ---------- */
function hideLoader(){ const l=$("#loader"); setTimeout(()=>l.classList.add("hide"),900); }

function initIntro(){
  const intro=$("#intro"), btn=$("#beginBtn");
  if(!intro||!btn) return;
  document.body.classList.add("intro-open");
  // starry / heart particles on intro canvas
  const c=$("#intro-canvas"); const ctx=c.getContext("2d"); let raf, parts=[];
  function resize(){ c.width=innerWidth; c.height=innerHeight; }
  resize(); addEventListener("resize",resize);
  for(let i=0;i<90;i++){ parts.push({x:Math.random()*c.width,y:Math.random()*c.height,
    r:Math.random()*1.8+0.4,s:Math.random()*0.4+0.1,tw:Math.random()*Math.PI*2,heart:Math.random()<0.18}); }
  function draw(){
    ctx.clearRect(0,0,c.width,c.height);
    for(const p of parts){
      p.y-=p.s; p.tw+=0.03; if(p.y<-10){p.y=c.height+10;p.x=Math.random()*c.width;}
      const a=0.4+Math.sin(p.tw)*0.35;
      if(p.heart){ ctx.fillStyle="rgba(255,93,158,"+a+")"; ctx.font=(p.r*7)+"px serif"; ctx.fillText("❤",p.x,p.y); }
      else { ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7); ctx.fillStyle="rgba(255,236,200,"+a+")"; ctx.fill(); }
    }
    raf=requestAnimationFrame(draw);
  }
  draw();
  btn.addEventListener("click",()=>{
    intro.classList.add("hide");
    document.body.classList.remove("intro-open");
    try{ const au=$("#audio")||document.querySelector("audio"); if(au&&au.paused) au.play().catch(()=>{}); }catch(e){}
    confettiBurst(120);
    setTimeout(()=>{ cancelAnimationFrame(raf); intro.remove(); },1000);
  },{once:true});
}

document.addEventListener("DOMContentLoaded",()=>{
  renderAll();
  buildPanel();
  bindPanelActions();
  bindNav();
  bindCountdown();
  bindLightbox();
  bindPlayer();
  bindWish();
  initSparkles();
  initFX();
  hideLoader();
  initIntro();
  // gentle confetti welcome
  setTimeout(()=>confettiBurst(90),1400);
});

/* =====================================================================
   ENHANCEMENTS — hero hearts, heart tree, surprise letter, scrapbook
   ===================================================================== */

/* ---- Hero floating hearts + particles ---- */
function initHeroHearts(){
  const c = document.getElementById("hero-hearts");
  if(!c) return;
  const ctx = c.getContext("2d");
  const hero = document.getElementById("hero");
  let parts = [];
  function resize(){ c.width = hero.offsetWidth; c.height = hero.offsetHeight; }
  resize(); addEventListener("resize", resize);
  function accent(){ return getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#e8628a"; }
  function spawn(){
    return { x:Math.random()*c.width, y:c.height+20, s:Math.random()*0.5+0.25,
      r:Math.random()*10+6, sway:Math.random()*Math.PI*2, sw:Math.random()*0.02+0.005,
      a:Math.random()*0.4+0.15, heart:Math.random()<0.5 };
  }
  for(let i=0;i<26;i++){ const p=spawn(); p.y=Math.random()*c.height; parts.push(p); }
  function drawHeart(x,y,s,col,a){
    ctx.save(); ctx.translate(x,y); ctx.scale(s/28,s/28); ctx.globalAlpha=a; ctx.fillStyle=col;
    ctx.beginPath(); ctx.moveTo(0,0);
    ctx.bezierCurveTo(-14,-11,-14,-26,0,-18);
    ctx.bezierCurveTo(14,-26,14,-11,0,0); ctx.fill(); ctx.restore();
  }
  function loop(){
    ctx.clearRect(0,0,c.width,c.height);
    const col=accent();
    parts.forEach((p,i)=>{
      p.y -= p.s * (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--speed"))||1);
      p.sway += p.sw; p.x += Math.sin(p.sway)*0.4;
      if(p.y < -30){ parts[i]=spawn(); }
      if(p.heart) drawHeart(p.x,p.y,p.r,col,p.a);
      else { ctx.globalAlpha=p.a; ctx.fillStyle=col; ctx.beginPath(); ctx.arc(p.x,p.y,p.r*0.18,0,7); ctx.fill(); }
    });
    ctx.globalAlpha=1; requestAnimationFrame(loop);
  }
  loop();
}

/* ---- Since-birthday timer parts ---- */
function sinceParts(dateStr){
  const b = new Date(dateStr+"T00:00:00"); const now = new Date();
  const anniv = new Date(now.getFullYear(), b.getMonth(), b.getDate());
  const before = now < anniv;
  let years = now.getFullYear() - b.getFullYear() - (before?1:0);
  const last = new Date(now.getFullYear()-(before?1:0), b.getMonth(), b.getDate());
  let ms = now - last;
  const days = Math.floor(ms/864e5); ms -= days*864e5;
  const hrs = Math.floor(ms/36e5); ms -= hrs*36e5;
  const mins = Math.floor(ms/6e4); ms -= mins*6e4;
  const secs = Math.floor(ms/1e3);
  return { years, days, hrs, mins, secs };
}

/* ---- Interactive Heart Tree ---- */
function initHeartTree(){
  const stage = document.getElementById("treeStage");
  const canvas = document.getElementById("tree-canvas");
  const ground = document.getElementById("treeGround");
  const hole = document.getElementById("treeHole");
  const heart = document.getElementById("dragHeart");
  const instruction = document.getElementById("dragInstruction");
  const glowText = document.getElementById("treeGlowText");
  const timerBox = document.getElementById("treeTimer");
  if(!stage || !canvas) return;
  const ctx = canvas.getContext("2d");
  let W, H, planted=false, growth=0, bloom=0, segments=[], tips=[], hearts=[], sparkles=[], leaves=[];
  const maxGen = 7;

  function resize(){ W=canvas.width=stage.offsetWidth; H=canvas.height=stage.offsetHeight; }
  resize(); addEventListener("resize",()=>{ resize(); if(planted) buildTree(); });

  function accent(){ return getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()||"#e8628a"; }
  function accent2(){ return getComputedStyle(document.documentElement).getPropertyValue("--accent-2").trim()||"#ffb3c9"; }
  function bark(){ return getComputedStyle(document.documentElement).getPropertyValue("--ink").trim()||"#3a2530"; }

  function buildTree(){
    segments=[]; tips=[];
    const rootX=W/2, rootY=H-104;
    (function gen(x,y,ang,len,w,g){
      const x2=x+Math.cos(ang)*len, y2=y+Math.sin(ang)*len;
      segments.push({x1:x,y1:y,x2,y2,w,g});
      if(g>=maxGen||len<11){ tips.push({x:x2,y:y2}); return; }
      const n = g<2?2:(Math.random()<0.35?3:2);
      for(let i=0;i<n;i++){
        const spread=(i-(n-1)/2);
        const na=ang+spread*0.52+(Math.random()-0.5)*0.28;
        gen(x2,y2,na,len*(0.74+Math.random()*0.06),w*0.7,g+1);
      }
    })(rootX,rootY,-Math.PI/2,H*0.16,15,0);
    // roots (drawn downward, quick)
    segments.rootSegs=[];
    for(let i=0;i<5;i++){
      const a=Math.PI/2+(i-2)*0.42;
      segments.rootSegs.push({x1:rootX,y1:rootY,x2:rootX+Math.cos(a)*40,y2:rootY+Math.sin(a)*24,w:6});
    }
  }

  function draw(){
    ctx.clearRect(0,0,W,H);
    // roots grow first (0 -> 0.2)
    const rootP = Math.min(growth/0.2,1);
    ctx.strokeStyle=bark(); ctx.lineCap="round";
    (segments.rootSegs||[]).forEach(s=>{
      ctx.globalAlpha=0.5*rootP; ctx.lineWidth=s.w*rootP;
      ctx.beginPath(); ctx.moveTo(s.x1,s.y1);
      ctx.lineTo(s.x1+(s.x2-s.x1)*rootP, s.y1+(s.y2-s.y1)*rootP); ctx.stroke();
    });
    ctx.globalAlpha=1;
    // trunk/branches grow (0.15 -> 1)
    const tg = Math.max((growth-0.15)/0.85,0);
    segments.forEach(s=>{
      const a0=s.g/(maxGen+1), a1=(s.g+1)/(maxGen+1);
      let p=(tg-a0)/(a1-a0); if(p<=0) return; p=Math.min(p,1);
      ctx.strokeStyle=bark(); ctx.lineWidth=Math.max(s.w,1); ctx.globalAlpha=1;
      ctx.beginPath(); ctx.moveTo(s.x1,s.y1);
      ctx.lineTo(s.x1+(s.x2-s.x1)*p, s.y1+(s.y2-s.y1)*p); ctx.stroke();
    });
    ctx.globalAlpha=1;
    // blooming hearts
    hearts.forEach(h=>{ if(h.sc<h.max){ h.sc+=0.05; } drawHeartShape(h.x,h.y,h.sc,h.col); });
    // sparkles
    sparkles.forEach(s=>{ s.life-=0.02; s.y-=0.3; ctx.globalAlpha=Math.max(s.life,0); ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,7); ctx.fill(); });
    sparkles=sparkles.filter(s=>s.life>0);
    // floating heart leaves
    leaves.forEach(l=>{ l.x+=l.vx; l.y+=l.vy; l.vy+=0.004; l.rot+=l.vr; l.life-=0.006; drawHeartShape(l.x,l.y,l.s,l.col,Math.max(l.life,0),l.rot); });
    leaves=leaves.filter(l=>l.life>0 && l.y<H+40);
    ctx.globalAlpha=1;
    requestAnimationFrame(draw);
  }
  function drawHeartShape(x,y,s,col,alpha=1,rot=0){
    ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.scale(s/24,s/24); ctx.globalAlpha=alpha;
    ctx.fillStyle=col; ctx.shadowColor=col; ctx.shadowBlur=12;
    ctx.beginPath(); ctx.moveTo(0,0);
    ctx.bezierCurveTo(-13,-10,-13,-24,0,-16);
    ctx.bezierCurveTo(13,-24,13,-10,0,0); ctx.fill();
    ctx.restore(); ctx.globalAlpha=1; ctx.shadowBlur=0;
  }

  function plant(){
    if(planted) return; planted=true;
    heart.classList.add("planted");
    instruction.classList.add("hide");
    ground.classList.add("armed");
    buildTree();
    // magical burst
    if(typeof confettiBurst==="function"){ /* subtle */ }
    for(let i=0;i<40;i++) sparkles.push({x:W/2+(Math.random()-0.5)*70,y:H-104,r:Math.random()*2+1,life:1});
    draw();
    // grow animation
    const start=performance.now(), dur=3600;
    (function step(t){
      growth=Math.min((t-start)/dur,1);
      if(growth<1) requestAnimationFrame(step); else onGrown();
    })(start);
    // try play music
    const audio=document.getElementById("audio");
    if(audio && audio.src){ audio.play().then(()=>{ const tg=document.getElementById("playToggle"); if(tg) tg.textContent="⏸"; }).catch(()=>{}); }
  }

  function onGrown(){
    // bloom hearts along tips + some branch points, staggered
    const pts = tips.concat(segments.filter(s=>s.g>=4).map(s=>({x:s.x2,y:s.y2})));
    pts.forEach((pt,i)=>{
      setTimeout(()=>{
        hearts.push({x:pt.x+(Math.random()-0.5)*8,y:pt.y+(Math.random()-0.5)*8,sc:0,max:Math.random()*8+9,col:Math.random()<0.5?accent():accent2()});
        for(let k=0;k<3;k++) sparkles.push({x:pt.x+(Math.random()-0.5)*20,y:pt.y+(Math.random()-0.5)*20,r:Math.random()*1.6+0.6,life:1});
      }, i*18);
    });
    // glow text + timer
    glowText.classList.add("show");
    timerBox.classList.add("show");
    startTimer();
    // periodic floating heart leaves
    setInterval(()=>{
      if(!tips.length) return;
      for(let n=0;n<3;n++){
        const t=tips[Math.floor(Math.random()*tips.length)];
        leaves.push({x:t.x,y:t.y,vx:(Math.random()-0.5)*1.2,vy:-(Math.random()*0.6+0.2),vr:(Math.random()-0.5)*0.06,rot:0,s:Math.random()*8+9,col:Math.random()<0.5?accent():accent2(),life:1});
      }
    }, 2600);
  }

  function startTimer(){
    function tick(){
      if(!config.birthdayDate){
        timerBox.innerHTML = `<div class="count-box"><b>❤</b><span>Set a birthday<br>in Customize</span></div>`;
        return;
      }
      const p = sinceParts(config.birthdayDate);
      timerBox.innerHTML = [[p.years,"Years"],[p.days,"Days"],[p.hrs,"Hours"],[p.mins,"Minutes"],[p.secs,"Seconds"]]
        .map(([v,l])=>`<div class="count-box"><b>${v}</b><span>${l}</span></div>`).join("");
    }
    tick(); setInterval(tick,1000);
  }

  // Drag handling (pointer)
  let dragging=false;
  function isOverGround(clientY){
    const gr=ground.getBoundingClientRect();
    return clientY > gr.top - 40;
  }
  function onMove(e){
    if(!dragging) return;
    const pt = e.touches?e.touches[0]:e;
    const st=stage.getBoundingClientRect();
    heart.style.left = (pt.clientX-st.left)+"px";
    heart.style.bottom = "auto";
    heart.style.top = (pt.clientY-st.top-24)+"px";
    heart.style.transform = "translateX(-50%)";
    ground.classList.toggle("armed", isOverGround(pt.clientY));
  }
  function onUp(e){
    if(!dragging) return; dragging=false;
    heart.classList.remove("dragging");
    const pt=(e.changedTouches?e.changedTouches[0]:e);
    if(isOverGround(pt.clientY)) plant();
    else { heart.style.left="50%"; heart.style.top="auto"; heart.style.bottom="26px"; ground.classList.remove("armed"); }
    document.removeEventListener("pointermove",onMove);
    document.removeEventListener("pointerup",onUp);
  }
  function onDown(e){
    if(planted) return; e.preventDefault();
    dragging=true; heart.classList.add("dragging");
    document.addEventListener("pointermove",onMove);
    document.addEventListener("pointerup",onUp);
  }
  heart.addEventListener("pointerdown",onDown);
  // keyboard / click fallback
  heart.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); plant(); } });
}

/* ---- Surprise letter modal ---- */
function bindSurpriseLetter(){
  const btn=document.getElementById("openLetterBtn");
  const modal=document.getElementById("letterModal");
  const close=document.getElementById("letterClose");
  if(!btn||!modal) return;
  // sync letter text into modal
  function sync(){
    modal.querySelectorAll("[data-key]").forEach(el=>{
      const k=el.dataset.key; if(config[k]!==undefined) el.textContent=config[k];
    });
  }
  btn.addEventListener("click",()=>{ sync(); modal.classList.add("open"); if(typeof heartsFloat==="function") heartsFloat(); });
  close.addEventListener("click",()=>modal.classList.remove("open"));
  modal.addEventListener("click",e=>{ if(e.target===modal) modal.classList.remove("open"); });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape") modal.classList.remove("open"); });
}

/* ---- Polaroid captions on gallery ---- */
function decoratePolaroids(){
  const caps=["Us ♥","Forever","Sweet days","Together","Golden hour","My favorite"];
  document.querySelectorAll("#gallery.scrapbook .gallery__item").forEach((it,i)=>{
    if(it.querySelector(".polaroid-cap")) return;
    const s=document.createElement("span"); s.className="polaroid-cap";
    s.textContent=caps[i%caps.length]; it.appendChild(s);
  });
}
// re-decorate after gallery renders
const _renderGallery = renderGallery;
renderGallery = function(){ _renderGallery(); if(document.getElementById("gallery")?.classList.contains("scrapbook")) setTimeout(decoratePolaroids,0); };

document.addEventListener("DOMContentLoaded",()=>{
  initHeroHearts();
  initHeartTree();
  bindSurpriseLetter();
  setTimeout(decoratePolaroids,50);
});
