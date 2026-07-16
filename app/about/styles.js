// Extracted from the original static "About siNUsoid" page's <style> block,
// with all nav/navbar and footer rules removed (those elements no longer exist
// in this component). Kept as one plain CSS string (rendered via <style>) rather
// than converted to Tailwind/CSS modules, since it's a temporary page and this
// keeps the port 1:1 with the original design.
export const ABOUT_CSS = `
*{margin:0;padding:0;box-sizing:border-box;}
:root{--night:#030411;--deep:#071027;--polar:#baf7ff;--aurora:#5ffab8;--violet:#8f6cff;--rose:#ff62b7;--solstice:#ffd36a;}
html,body{width:100%;height:100%;overflow-x:hidden;background:var(--night);scroll-behavior:smooth;}
body{position:relative;color:#fff;background:#000000;}
body::before{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;background:linear-gradient(180deg,rgba(186,247,255,.07) 0%,transparent 24%,rgba(255,211,106,.08) 52%,rgba(255,98,183,.08) 74%,transparent 100%),conic-gradient(from 214deg at 68% 18%,rgba(186,247,255,.26),rgba(95,250,184,.16),rgba(143,108,255,.2),rgba(255,98,183,.13),rgba(255,211,106,.1),rgba(186,247,255,.26)),linear-gradient(118deg,transparent 0 20%,rgba(186,247,255,.14) 27%,transparent 36%,rgba(143,108,255,.16) 48%,transparent 58%,rgba(95,250,184,.1) 67%,transparent 78%);background-blend-mode:screen,screen,normal;}
body::after{content:'';position:fixed;inset:0;z-index:1;pointer-events:none;opacity:.32;background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.035) 0 1px,transparent 1px 90px),repeating-linear-gradient(0deg,rgba(186,247,255,.025) 0 1px,transparent 1px 74px),linear-gradient(135deg,transparent 0 44%,rgba(255,211,106,.12) 50%,transparent 57%);mix-blend-mode:screen;}
@media (prefers-reduced-motion:reduce){
  *{animation-duration:.001ms !important;animation-iteration-count:1 !important;transition-duration:.001ms !important;}
}
#c{position:fixed;inset:0;z-index:1;pointer-events:none;opacity:.82;mix-blend-mode:screen;}


.hero{position:relative;z-index:10;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:0;overflow:hidden;background:#000;}
.hero-bg{position:absolute;inset:0;z-index:1;width:100%;height:100%;border:0;}
.hero-content{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:32px;text-align:center;padding:0 24px;pointer-events:none;}
.hero-cta{font-family:'Orbitron',sans-serif;font-size:13px;font-weight:700;letter-spacing:.14em;color:var(--polar);border:1.5px solid rgba(186,247,255,.5);border-radius:40px;padding:16px 38px;text-decoration:none;text-transform:uppercase;background:rgba(186,247,255,.05);box-shadow:0 0 26px rgba(186,247,255,.16);pointer-events:auto;transition:background .3s,box-shadow .3s,transform .25s cubic-bezier(.34,1.56,.64,1);}
.hero-cta:hover{background:rgba(186,247,255,.14);box-shadow:0 0 40px rgba(186,247,255,.32);transform:translateY(-2px);}

.hint{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);font-family:'Inter',sans-serif;font-size:12px;letter-spacing:.06em;color:rgba(255,255,255,.3);z-index:100;pointer-events:none;animation:pf 2s ease-in-out infinite;}
@keyframes pf{0%,100%{opacity:.3;}50%{opacity:.65;}}

/* HISTORY SECTION */
.history-atmosphere{position:relative;z-index:10;overflow:hidden;scroll-margin-top:90px;}
#starfield-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;}
.history-section{position:relative;margin:70px 52px 80px;border-radius:22px;overflow:hidden;border:1px solid rgba(186,247,255,.22);background:linear-gradient(180deg,rgba(7,16,39,.72),rgba(18,7,31,.68));box-shadow:0 28px 90px rgba(3,4,17,.65),inset 0 0 60px rgba(186,247,255,.05);}
#lightfall-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;}
.history-inner{position:relative;z-index:2;display:flex;align-items:center;gap:110px;padding:60px 52px;}

/* real-logo scroll carousel — simple, robust, can never overflow the panel */
.hist-swiper-wrap{flex:0 0 auto;width:100%;max-width:380px;overflow:hidden;}
.hist-swiper{width:100%;padding:14px 0 34px;overflow:hidden;}
.hist-swiper .swiper-slide{width:150px;height:190px;flex-shrink:0;}
.hist-card{width:100%;height:100%;border-radius:14px;background:linear-gradient(180deg,rgba(255,255,255,.08),rgba(186,247,255,.035));border:1px solid rgba(226,249,255,.18);backdrop-filter:blur(6px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;transition:transform .35s,border-color .35s,box-shadow .35s;padding:14px;overflow:hidden;transform:scale(.86);opacity:.55;}
.hist-swiper .swiper-slide-active .hist-card{background:linear-gradient(180deg,rgba(186,247,255,.14),rgba(255,211,106,.08));border-color:rgba(186,247,255,.52);box-shadow:0 0 30px rgba(186,247,255,.2),0 0 46px rgba(255,211,106,.1);transform:scale(1) rotate(-1.5deg);opacity:1;}
.hist-card-logo-wrap{width:100%;height:88px;display:flex;align-items:center;justify-content:center;overflow:hidden;}
.hist-card-logo-img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;filter:drop-shadow(0 2px 10px rgba(0,0,0,.35));}
.hist-card-ver{font-family:'Orbitron',sans-serif;font-size:11px;font-weight:900;color:var(--polar);letter-spacing:.06em;white-space:nowrap;}
.hist-card-dot{width:32px;height:3px;border-radius:4px;background:linear-gradient(90deg,var(--polar),var(--aurora),var(--solstice));}
.hist-swiper .swiper-pagination{position:relative;margin-top:2px;}
.hist-swiper .swiper-pagination-bullet{background:rgba(255,255,255,.35);opacity:1;margin:0 6px !important;}
.hist-swiper .swiper-pagination-bullet-active{background:linear-gradient(90deg,var(--polar),var(--violet),var(--solstice));}
.history-text{flex:1;}
.history-text h2{font-family:'Orbitron',sans-serif;font-size:clamp(22px,2.8vw,36px);font-weight:900;color:#fff;margin-bottom:22px;letter-spacing:.06em;}
.history-text p{font-family:'Inter',sans-serif;font-size:15px;line-height:1.8;color:rgba(255,255,255,.72);max-width:520px;}

/* ── MEET THE CORE (swipe carousel, photo-free) ── */
.tc-section{position:relative;z-index:10;padding:80px 52px 100px;overflow:hidden;background:#000;}
.tc-section>*{position:relative;z-index:1;}
.tc-header{text-align:center;margin-bottom:48px;}
.tc-header h2{font-family:'Orbitron',sans-serif;font-size:clamp(26px,3.2vw,48px);font-weight:900;color:#fff;letter-spacing:.06em;margin-bottom:12px;position:relative;display:inline-block;}
.tc-header h2 .g{background:linear-gradient(90deg,var(--polar),var(--aurora),var(--violet),var(--rose));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.tc-header p{font-family:'Inter',sans-serif;font-size:15px;color:rgba(255,255,255,.5);max-width:560px;margin:24px auto 0;line-height:1.7;}

/* 4-col grid */
.tc-grid-wrap{position:relative;width:100%;max-width:900px;margin:0 auto;}
.tc-grid{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr);aspect-ratio:4/3;gap:10px;border-radius:20px;overflow:hidden;padding:10px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(7,16,39,.2));box-shadow:0 20px 70px -15px rgba(0,0,0,.92),0 0 60px rgba(186,247,255,.06);outline:1px solid rgba(186,247,255,.13);}

/* each cell — tinted by its own accent pair instead of a photo */
.tc-cell{position:relative;border-radius:10px;overflow:hidden;transition:grid-column .5s,grid-row .5s;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 28% 22%,color-mix(in srgb,var(--tc-c1,#baf7ff) 38%,transparent),transparent 62%),rgba(255,255,255,.035);outline:2px solid color-mix(in srgb,var(--tc-c1,#baf7ff) 22%,transparent);}

.tc-role-bg{position:absolute;top:0;left:0;right:0;padding:14px 12px 0;font-family:'Orbitron',sans-serif;font-weight:900;color:rgba(255,255,255,.16);text-transform:uppercase;line-height:1;pointer-events:none;text-align:center;}

/* featured (2×2) */
.tc-cell.feat{background:radial-gradient(circle at 26% 20%,color-mix(in srgb,var(--tc-c1,#baf7ff) 32%,transparent),transparent 65%),rgba(0,0,0,.4);backdrop-filter:blur(4px);}
.tc-cell.feat .tc-role-bg{font-size:clamp(1.1rem,2.3vw,2.2rem);text-shadow:0 0 40px rgba(255,255,255,.22);}
.tc-cell.feat .tc-avatar{width:96px;height:96px;}
.tc-cell.feat .tc-avatar svg{width:42px;height:42px;}
.tc-cell.feat .tc-info{position:absolute;bottom:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;background:rgba(0,0,0,.45);backdrop-filter:blur(6px);}
.tc-info-text{}
.tc-info-name{font-family:'Inter',sans-serif;font-size:clamp(13px,1.4vw,17px);font-weight:600;color:#fff;line-height:1.1;}
.tc-info-role{font-family:'Orbitron',sans-serif;font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:rgba(226,249,255,.68);margin-top:3px;}
.tc-badge{display:inline-flex;align-items:center;gap:5px;font-family:'Orbitron',sans-serif;font-size:8px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#0c0616;background:linear-gradient(90deg,var(--solstice),#fff4bb);padding:5px 10px;border-radius:20px;white-space:nowrap;}

/* small cards */
.tc-cell.small{cursor:pointer;background:radial-gradient(circle at 30% 24%,color-mix(in srgb,var(--tc-c1,#baf7ff) 30%,transparent),transparent 65%),rgba(0,0,0,.4);backdrop-filter:blur(4px);}
.tc-cell.small .tc-role-bg{padding:4px 6px 0;font-size:clamp(.55rem,1vw,.9rem);}
.tc-cell.small .tc-avatar{width:44px;height:44px;}
.tc-cell.small .tc-avatar svg{width:19px;height:19px;}
.tc-cell.small:hover .tc-avatar{transform:scale(1.08);}
.tc-cell.small .tc-hover{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,.5);opacity:0;transition:opacity .25s;padding:6px;}
.tc-cell.small:hover .tc-hover{opacity:1;}
.tc-hover span{font-family:'Inter',sans-serif;font-size:10px;font-weight:600;color:#fff;text-align:center;line-height:1.3;}
.tc-hover em{font-family:'Orbitron',sans-serif;font-size:7px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.6);margin-top:3px;font-style:normal;}
.tc-cell.small .tc-ring{position:absolute;inset:0;border-radius:10px;outline:2px solid rgba(255,255,255,.1);transition:outline-color .25s;pointer-events:none;}
.tc-cell.small:hover .tc-ring{outline-color:color-mix(in srgb,var(--tc-c1,#baf7ff) 65%,transparent);}

/* icon avatar (replaces the old <img>) */
.tc-avatar{position:relative;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.12),rgba(0,0,0,.3));transition:transform .3s;}
.tc-avatar::before{content:'';position:absolute;inset:0;border-radius:50%;padding:1.5px;background:conic-gradient(from 120deg,var(--tc-c1,#baf7ff),var(--tc-c2,#ff62b7),var(--tc-c1,#baf7ff));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;}
.tc-avatar svg{position:relative;z-index:1;stroke:var(--tc-c1,#baf7ff);color:var(--tc-c2,#ff62b7);}
/* core member photo — used instead of the icon once a member has m.photo set (see MEMBERS in scene.js) */
.tc-avatar-img{position:relative;z-index:1;width:100%;height:100%;border-radius:50%;object-fit:cover;}

/* flip animation on swipe */
@keyframes tcFlip{0%{transform:rotateY(0);}50%{transform:rotateY(90deg);}100%{transform:rotateY(0);}}
.tc-flipping{animation:tcFlip .6s ease-in-out;}

/* Particle Canvas bg — ported from ParticleCanvas (orbiting particle swarm) */
/* Antigravity physics canvas bg — ported from AntiGravityCanvas */
.tc-antigravity-canvas{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:auto;display:block;cursor:crosshair;}
.tc-section>.tc-antigravity-canvas{z-index:0;}
.tc-ag-debug{position:absolute;bottom:14px;right:18px;pointer-events:none;font-family:'Courier New',monospace;font-size:11px;line-height:1.6;color:rgba(255,255,255,.25);text-align:right;margin:0;}
.tc-ag-debug p{margin:0;}

/* fade-up reveal for the header, echoing AetherFlowHero's staggered entrance */
.tc-header h2,.tc-header p{opacity:0;transform:translateY(20px);}
.tc-header.in-view h2{animation:tcFadeUp .8s cubic-bezier(.4,0,.2,1) .1s forwards;}
.tc-header.in-view p{animation:tcFadeUp .8s cubic-bezier(.4,0,.2,1) .3s forwards;}
@keyframes tcFadeUp{to{opacity:1;transform:translateY(0);}}

@media(max-width:1024px){
  .history-inner{flex-wrap:wrap;padding:44px 32px;gap:32px;}
  .hist-swiper-wrap{max-width:100%;}
}
@media(max-width:768px){
  .hero-content{gap:24px;}
  .tc-section{padding:60px 20px 80px;}
  .tc-grid{gap:6px;padding:6px;}
}

@media(max-width:480px){
  .hero-cta{padding:14px 28px;font-size:11px;}
}

`;
