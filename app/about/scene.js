/*
 * Ported from the original static "About siNUsoid" page.
 * This file intentionally stays plain JS (not .ts) — the project's
 * tsconfig has allowJs:true / no checkJs, so this heavy canvas/WebGL/
 * three.js code isn't forced through strict null-checking. It's a direct
 * port of the imperative animation script, with two additions so it behaves
 * inside a React/SPA lifecycle instead of a single static page load:
 *   1. requestAnimationFrame loops / timers now check a "destroyed" flag
 *      so they stop when the component unmounts (e.g. client-side nav
 *      away from /about), instead of running forever in the background.
 *   2. window-level listeners are attached with an AbortController signal
 *      so they're removed on cleanup too.
 * Everything else (the three.js mascot, starfield, lightfall shader,
 * "Meet the Core" grid, antigravity particles) is unchanged logic.
 */

// Loads an external script once and caches the promise on the element,
// so repeated calls (e.g. React StrictMode's double-effect in dev) reuse
// the same <script> tag instead of injecting duplicates.
export function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "true") {
        resolve();
      } else {
        existing.addEventListener("load", () => resolve());
        existing.addEventListener("error", reject);
      }
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = reject;
    document.body.appendChild(script);
  });
}

// Watches `el` and calls onChange(true/false) whenever it enters/leaves the
// viewport. Used to pause the four requestAnimationFrame loops below (3D
// mascot, starfield, WebGL shader, particle physics) while their section is
// scrolled off-screen — they were previously running at full cost forever,
// even fully hidden behind other sections, which was the single biggest
// source of ongoing CPU/GPU load on this page. Returns an unsubscribe fn.
function observeVisibility(el, onChange) {
  if (!el || !("IntersectionObserver" in window)) {
    onChange(true);
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((entry) => onChange(entry.isIntersecting)),
    { rootMargin: "150px 0px" } // small buffer so animation resumes just before it's visible
  );
  io.observe(el);
  return () => io.disconnect();
}

// Initializes the hero mascot (three.js), history-section starfield +
// lightfall shader backgrounds, and the "Meet the Core" rotating grid +
// antigravity particle background. Requires window.THREE to be loaded
// first. Returns a cleanup function.
export function initSceneScripts() {
  let __destroyed = false;
  const __ac = new AbortController();
  const __cleanupFns = [];
  const THREE = window.THREE;

  const scene=new THREE.Scene();
  scene.background=new THREE.Color(0x030411);
  const camera=new THREE.PerspectiveCamera(36,innerWidth/innerHeight,0.1,50);
  camera.position.set(0,0.1,6.5);
  const renderer=new THREE.WebGLRenderer({canvas:document.getElementById('c'),antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setSize(innerWidth,innerHeight);
  renderer.outputEncoding=THREE.sRGBEncoding;
  window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);},{signal:__ac.signal});

  const mouse=new THREE.Vector2();
  window.addEventListener('mousemove',e=>{mouse.x=(e.clientX/innerWidth)*2-1;mouse.y=-(e.clientY/innerHeight)*2+1;},{signal:__ac.signal});

  // LIGHTS
  scene.add(new THREE.AmbientLight(0x071027,2.25));
  const kL=new THREE.DirectionalLight(0xffd36a,1.08);kL.position.set(3,5,4);scene.add(kL);
  const fL=new THREE.DirectionalLight(0xbaf7ff,0.42);fL.position.set(-3,1,2);scene.add(fL);
  const rC=new THREE.PointLight(0xbaf7ff,3.1,16);rC.position.set(-4,3.5,-3);scene.add(rC);
  const rP=new THREE.PointLight(0x8f6cff,2.7,16);rP.position.set(4,-1,-3);scene.add(rP);
  const tL=new THREE.PointLight(0xffffff,0.55,8);tL.position.set(2,5,1);scene.add(tL);

  // HALO
  const hCv=document.createElement('canvas');hCv.width=hCv.height=512;
  const hCtx=hCv.getContext('2d');
  const hg=hCtx.createRadialGradient(256,256,0,256,256,256);
  hg.addColorStop(0,'rgba(143,108,255,.66)');hg.addColorStop(.32,'rgba(186,247,255,.34)');
  hg.addColorStop(.62,'rgba(95,250,184,.18)');hg.addColorStop(.78,'rgba(255,211,106,.14)');hg.addColorStop(1,'rgba(0,0,0,0)');
  hCtx.fillStyle=hg;hCtx.fillRect(0,0,512,512);
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(hCv),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
  halo.scale.set(13,13,1);halo.position.set(2,.3,-4);scene.add(halo);

  // PARTICLES
  const N=90,pg=new THREE.BufferGeometry(),pp=new Float32Array(N*3),pc=new Float32Array(N*3);
  const Ca=new THREE.Color(0xbaf7ff),Cb=new THREE.Color(0xffd36a);
  for(let i=0;i<N;i++){const r=3+Math.random()*4,t=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1);pp[i*3]=r*Math.sin(p)*Math.cos(t)+1.5;pp[i*3+1]=r*Math.sin(p)*Math.sin(t)*.5;pp[i*3+2]=r*Math.cos(p)*.3-2.5;const c=Math.random()<.5?Ca:Cb;pc[i*3]=c.r;pc[i*3+1]=c.g;pc[i*3+2]=c.b;}
  pg.setAttribute('position',new THREE.BufferAttribute(pp,3));pg.setAttribute('color',new THREE.BufferAttribute(pc,3));
  const dust=new THREE.Points(pg,new THREE.PointsMaterial({size:.038,vertexColors:true,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));
  scene.add(dust);

  const clay=(col,r=0.28,cc=0.92)=>new THREE.MeshPhysicalMaterial({color:col,roughness:r,metalness:0,clearcoat:cc,clearcoatRoughness:0.09});

  // CHARACTER
  const ch=new THREE.Group();ch.position.set(2.,-0.85,0);ch.visible=false;scene.add(ch);

  // body
  const bPts=[[.01,-.92],[.2,-.88],[.48,-.7],[.64,-.28],[.66,.14],[.57,.48],[.42,.68],[.24,.81],[.09,.89]].map(([x,y])=>new THREE.Vector2(x,y));
  ch.add(new THREE.Mesh(new THREE.LatheGeometry(bPts,72),clay(0x18103a)));

  // collar
  const col=new THREE.Mesh(new THREE.TorusGeometry(.2,.042,10,24),clay(0x241855,.4));
  col.rotation.x=Math.PI/2;col.position.set(0,.82,0);ch.add(col);

  // arms
  const aL=new THREE.Mesh(new THREE.SphereGeometry(.17,18,18),clay(0x18103a));
  aL.scale.set(.68,1.2,.75);aL.position.set(-.63,.16,.08);aL.rotation.z=.68;ch.add(aL);
  const aR=new THREE.Mesh(new THREE.SphereGeometry(.17,18,18),clay(0x18103a));
  aR.scale.set(.68,1.2,.75);aR.position.set(.63,.16,.08);aR.rotation.z=-.68;ch.add(aR);

  // neck pivot
  const nk=new THREE.Group();nk.position.set(0,.88,0);nk.rotation.order='YXZ';ch.add(nk);
  const HY=.5;

  // head
  const hd=new THREE.Mesh(new THREE.SphereGeometry(.48,54,54),clay(0x20103e,.25,.86));
  hd.scale.set(1,1.05,.95);hd.position.y=HY;nk.add(hd);

  // ears
  [[-.46,.04],[.46,.04]].forEach(([x,z])=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.12,16,16),clay(0x20103e,.25,.86));e.scale.set(.58,.78,.5);e.position.set(x,HY+.05,z*.1);nk.add(e);});

  // blush
  const blM=new THREE.MeshStandardMaterial({color:0xff3d68,roughness:.9,transparent:true,opacity:.32});
  [-.28,.28].forEach(x=>{const b=new THREE.Mesh(new THREE.CircleGeometry(.09,16),blM);b.position.set(x,HY-.02,.41);nk.add(b);});

  // Crown removed
  const CRY0=0; // crown removed placeholder

  // EYES
  const ER=.175,PR=.092;
  const egL=new THREE.Group(),egR=new THREE.Group(),pvL=new THREE.Group(),pvR=new THREE.Group();
  const scM=new THREE.MeshPhysicalMaterial({color:0xf8f5ff,roughness:.1,metalness:0,clearcoat:1,clearcoatRoughness:.04});
  const puM=new THREE.MeshStandardMaterial({color:0x020010,roughness:.1});
  const irM=new THREE.MeshStandardMaterial({color:0x1432b8,roughness:.3,metalness:.1});
  const hlM=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:2.2,roughness:0});
  [[egL,pvL,-.2],[egR,pvR,.2]].forEach(([eg,pv,x])=>{
    eg.position.set(x,HY+.1,.43);nk.add(eg);
    eg.add(new THREE.Mesh(new THREE.SphereGeometry(ER,28,28),scM));
    const ir=new THREE.Mesh(new THREE.SphereGeometry(PR*1.2,18,18),irM);ir.position.z=ER*.73;eg.add(ir);
    eg.add(pv);
    const pu=new THREE.Mesh(new THREE.SphereGeometry(PR,18,18),puM);pu.position.z=ER*.83;pv.add(pu);
    const h1=new THREE.Mesh(new THREE.SphereGeometry(.031,10,10),hlM);h1.position.set(-.04,.05,ER*.91);pv.add(h1);
    const h2=new THREE.Mesh(new THREE.SphereGeometry(.013,8,8),hlM);h2.position.set(.053,-.038,ER*.92);pv.add(h2);
  });

  // eyebrows
  const brM=new THREE.MeshStandardMaterial({color:0x0b051e,roughness:.5});
  const brL=new THREE.Mesh(new THREE.BoxGeometry(.16,.034,.034),brM);brL.position.set(-.2,HY+.27,.44);brL.rotation.z=.25;nk.add(brL);
  const brR=new THREE.Mesh(new THREE.BoxGeometry(.16,.034,.034),brM);brR.position.set(.2,HY+.27,.44);brR.rotation.z=-.25;nk.add(brR);
  const BLY=HY+.27,BRY=HY+.27;

  // smile / mouth
  const smM=new THREE.Mesh(new THREE.TorusGeometry(.1,.022,8,18,Math.PI),new THREE.MeshStandardMaterial({color:0x08041a,roughness:.4}));
  smM.rotation.z=Math.PI;smM.position.set(0,HY-.165,.45);nk.add(smM);
  const omM=new THREE.Mesh(new THREE.TorusGeometry(.12,.028,8,20),new THREE.MeshStandardMaterial({color:0x08041a,roughness:.4}));
  omM.position.set(0,HY-.165,.45);omM.scale.setScalar(.001);nk.add(omM);
  const tgM=new THREE.Mesh(new THREE.SphereGeometry(.072,14,10),new THREE.MeshStandardMaterial({color:0xe0285a,roughness:.55}));
  tgM.position.set(0,HY-.275,.45);tgM.scale.set(.001,.001,.001);nk.add(tgM);

  // Orbiting badges removed

  // BLINK
  let bT=-1;let __blinkTimer=null;(function sb(){if(__destroyed)return;__blinkTimer=setTimeout(()=>{if(__destroyed)return;bT=performance.now();sb();},2500+Math.random()*4500);})();
  __cleanupFns.push(()=>clearTimeout(__blinkTimer));

  // CLICK
  let ckS=-1;const CKD=2700;let gOn=true;
  renderer.domElement.addEventListener('click',()=>{ckS=performance.now();gOn=false;bT=-1;},{signal:__ac.signal});

  // GAZE
  const rc=new THREE.Raycaster(),gPl=new THREE.Plane(new THREE.Vector3(0,0,1),-2.8),cw=new THREE.Vector3(2,.2,2.8);
  let gy=0,gx=0;
  function gaze(){
    if(!gOn)return;
    rc.setFromCamera(mouse,camera);rc.ray.intersectPlane(gPl,cw);
    const wp=new THREE.Vector3();nk.getWorldPosition(wp);
    const d=new THREE.Vector3().subVectors(cw,wp);
    gy+=(THREE.MathUtils.clamp(Math.atan2(d.x,d.z),-.55,.55)-gy)*.09;
    gx+=(THREE.MathUtils.clamp(-Math.atan2(d.y,Math.sqrt(d.x*d.x+d.z*d.z))*.55,-.28,.28)-gx)*.09;
    nk.rotation.y=gy;nk.rotation.x=gx;nk.updateMatrixWorld(true);
    [pvL,pvR].forEach(pv=>{const sq=pv.quaternion.clone();pv.lookAt(cw);const tq=pv.quaternion.clone();pv.quaternion.copy(sq).slerp(tq,.14);});
  }

  let heroVisible=true;
  __cleanupFns.push(observeVisibility(document.getElementById('hero'),v=>{heroVisible=v;}));

  const clk=new THREE.Clock();
  (function loop(){
    if(__destroyed)return;
    requestAnimationFrame(loop);
    if(!heroVisible)return; // skip the update + WebGL render while scrolled away
    const t=clk.getElapsedTime(),now=performance.now();
    gaze();
    if(gOn){ch.position.y=-.85+Math.sin(t*.85)*.07;ch.rotation.z=Math.sin(t*.56)*.022;}

    if(ckS>=0){
      const p=Math.min((now-ckS)/CKD,1);
      if(p<.18){
        const e=(s=>s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2)(p/.18);
        egL.scale.set(1+e*.65,1+e*.78,1);egR.scale.set(1+e*.65,1+e*.78,1);
        brL.position.y=BLY+e*.32;brL.rotation.z=.25-e*.55;
        brR.position.y=BRY+e*.32;brR.rotation.z=-.25+e*.55;
        smM.visible=false;omM.scale.setScalar(e*1.1);
        tgM.scale.set(e*1.25,e*.55,e*.65);tgM.position.y=HY-.275-e*.08;
        pvL.rotation.set(.28,-.92,0);pvR.rotation.set(.28,.92,0);
      }else if(p<.58){
        const s=(p-.18)/.4;
        ch.rotation.y=s*Math.PI*2;ch.position.y=-.85+Math.sin(s*Math.PI)*.25;
        brL.position.y=BLY+.32+Math.sin(s*Math.PI*6)*.04;brR.position.y=BRY+.32+Math.sin(s*Math.PI*6+1)*.04;
        tgM.position.y=HY-.275-.08+Math.sin(s*Math.PI*9)*.07;
        egL.scale.set(1.65,1.78,1);egR.scale.set(1.65,1.78,1);
      }else if(p<.76){
        const s=(p-.58)/.18;
        ch.rotation.y=0;ch.position.x=2.+Math.sin(s*Math.PI*10)*(1-s)*.24;ch.position.y=-.85;
        tgM.position.y=HY-.275-.08+Math.sin(s*Math.PI*12)*.05;
      }else{
        const ease=1-Math.pow(1-(p-.76)/.24,3);
        egL.scale.set(1+(1-ease)*.65,1+(1-ease)*.78,1);egR.scale.set(1+(1-ease)*.65,1+(1-ease)*.78,1);
        brL.position.y=BLY+(1-ease)*.32;brL.rotation.z=.25-(1-ease)*.55;
        brR.position.y=BRY+(1-ease)*.32;brR.rotation.z=-.25+(1-ease)*.55;
        omM.scale.setScalar((1-ease)*1.1);tgM.scale.set((1-ease)*1.25,(1-ease)*.55,(1-ease)*.65);
        ch.position.x=2.;ch.rotation.y=0;ch.position.y=-.85+Math.sin(t*.85)*.07;
        if(ease>.85)smM.visible=true;
      }
      if(p>=1){
        ckS=-1;gOn=true;
        egL.scale.set(1,1,1);egR.scale.set(1,1,1);
        brL.position.y=BLY;brL.rotation.z=.25;brR.position.y=BRY;brR.rotation.z=-.25;
        smM.visible=true;omM.scale.setScalar(.001);tgM.scale.set(.001,.001,.001);
        pvL.rotation.set(0,0,0);pvR.rotation.set(0,0,0);
        ch.position.set(2.,-.85,0);ch.rotation.set(0,0,0);
      }
    }

    if(gOn){const bs=(()=>{if(bT<0)return 1;const p2=(now-bT)/165;if(p2>1){bT=-1;return 1;}return Math.max(.04,1-Math.sin(p2*Math.PI)*.96);})();egL.scale.y=bs;egR.scale.y=bs;}

    halo.material.rotation=t*.028;dust.rotation.y=t*.013;
    renderer.render(scene,camera);
  })();

  // ── STARFIELD BACKGROUND FOR HISTORY SECTION (behind lightfall) ──
  (function initStarfield(){
    const cv=document.getElementById('starfield-canvas');
    if(!cv)return;
    const ctx=cv.getContext('2d');
    if(!ctx)return;

    const COUNT=220,SPEED=0.35,MAXD=1500,COLOR='#eaf9ff';
    let w=0,h=0,tick=0,stars=[];

    function mkStar(z){
      return{x:(Math.random()-0.5)*w*2,y:(Math.random()-0.5)*h*2,z:z??Math.random()*MAXD,ts:Math.random()*0.02+0.01,to:Math.random()*Math.PI*2};
    }
    function resize(){
      w=cv.parentElement.offsetWidth;h=cv.parentElement.offsetHeight;
      cv.width=w;cv.height=h;
      stars=Array.from({length:COUNT},()=>mkStar());
      ctx.fillStyle='#030411';ctx.fillRect(0,0,w,h);
    }
    resize();
    const __roStarfield=new ResizeObserver(resize);__roStarfield.observe(cv.parentElement);
    __cleanupFns.push(()=>__roStarfield.disconnect());

    let starfieldVisible=true;
    __cleanupFns.push(observeVisibility(cv.parentElement,v=>{starfieldVisible=v;}));

    (function frame(){
      if(__destroyed)return;
      requestAnimationFrame(frame);
      if(!starfieldVisible)return;
      tick++;
      ctx.fillStyle='rgba(3,4,17,0.2)';
      ctx.fillRect(0,0,w,h);
      const cx=w/2,cy=h/2;
      for(const s of stars){
        s.z-=SPEED*2;
        if(s.z<=0){s.x=(Math.random()-0.5)*w*2;s.y=(Math.random()-0.5)*h*2;s.z=MAXD;}
        const scale=400/s.z;
        const x=cx+s.x*scale,y=cy+s.y*scale;
        if(x<-10||x>w+10||y<-10||y>h+10)continue;
        const size=Math.max(0.5,(1-s.z/MAXD)*2.2);
        let op=(1-s.z/MAXD)*0.8+0.1;
        if(s.ts>0.015)op*=0.7+0.3*Math.sin(tick*s.ts+s.to);
        ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);
        ctx.fillStyle=COLOR;ctx.globalAlpha=op;ctx.fill();
      }
      ctx.globalAlpha=1;
    })();
  })();

  // ── LIGHTFALL BACKGROUND FOR HISTORY SECTION ──
  (function initLightfall(){
    const cv=document.getElementById('lightfall-canvas');
    if(!cv)return;
    const gl=cv.getContext('webgl',{alpha:true,antialias:true});
    if(!gl)return;

    const vSrc=`attribute vec2 a_pos;void main(){gl_Position=vec4(a_pos,0.,1.);}`;
    const fSrc=`
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;

  vec3 pal(float t){
    vec3 a=vec3(0.73,0.97,1.);
    vec3 b=vec3(0.38,0.98,0.72);
    vec3 c=vec3(1.,0.83,0.42);
    float h=fract(t);
    if(h<0.5)return mix(a,b,h*2.);
    return mix(b,c,(h-.5)*2.);
  }
  vec3 tanh3(vec3 x){vec3 e=exp(-2.*x);return(1.-e)/(1.+e);}

  vec2 scene(vec2 fr,vec2 r){
    vec2 P=(fr+fr-r)/r.x;float z=0.;float d=1e3;vec4 O=vec4(0.);
    for(int k=0;k<39;k++){
      if(d<=1e-4)break;
      O=z*normalize(vec4(P,3.,0.))-vec4(0.,4.,1.,0.)/4.5;
      d=1.-sqrt(dot(O,O));z+=d;
    }
    return vec2(O.x,atan(O.z,O.y));
  }

  void main(){
    vec2 r=u_res;
    vec2 uv0=(gl_FragCoord.xy*2.-r)/r.x;
    float T=0.1*u_time*0.45+9.;
    float dens=0.55;
    float ang=max(1.,floor(6.2832*max(dens,0.05)+.5));
    vec2 Y=vec2(5e-3,6.2832/ang);

    vec2 c0=scene(gl_FragCoord.xy,r);
    vec2 cdx=scene(gl_FragCoord.xy+vec2(1.,0.),r);
    vec2 cdy=scene(gl_FragCoord.xy+vec2(0.,1.),r);
    vec2 dCx=cdx-c0;vec2 dCy=cdy-c0;
    dCx.y-=6.2832*floor(dCx.y/6.2832+.5);
    dCy.y-=6.2832*floor(dCy.y/6.2832+.5);
    vec2 fw=abs(dCx)+abs(dCy);
    vec2 C=c0;

    vec2 P2=vec2(2.,1.)*uv0-(r/r.x)*vec2(0.,1.);
    vec4 O=vec4(vec3(0.04,0.02,0.12)*90.*.3/(1e3*dot(P2,P2)+6.),0.);

    float zr=5e-4*1.;
    vec2 rr=vec2(max(length(fw),1e-5));
    float tail=19./max(1.,0.05);

    for(int m=0;m<4;m++){
      float jf=float(m)+1.;
      float ic=fract(sin(dot(vec2(jf,floor(C.x/Y.x+.5)),vec2(7.,11.))*73.));
      vec2 Pp=C-(T+T*ic)*vec2(0.,1.);
      Pp-=floor(Pp/Y+.5)*Y;
      float h=fract(8663.*ic);
      vec3 col=pal(h);
      float weight=mix(1.5,1.+sin(T+7.*h+4.),1.);
      vec2 inner=vec2(length(max(Pp,vec2(-1.,0.))),length(Pp)-zr)-zr;
      vec2 sm=vec2(1.)-smoothstep(-rr,rr,inner);
      O.rgb+=dot(sm,vec2(exp(tail*Pp.y),3.))*col*weight;
      C.x+=Y.x/8.;
    }
    vec3 col=sqrt(tanh3(max(O.rgb*0.85-vec3(.04,.08,.02),0.)));
    gl_FragColor=vec4(col,0.92);
  }`;

    function mkShader(t,s){const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);return sh;}
    const prog=gl.createProgram();
    gl.attachShader(prog,mkShader(gl.VERTEX_SHADER,vSrc));
    gl.attachShader(prog,mkShader(gl.FRAGMENT_SHADER,fSrc));
    gl.linkProgram(prog);gl.useProgram(prog);

    const buf=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,buf);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const loc=gl.getAttribLocation(prog,'a_pos');
    gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);

    const uRes=gl.getUniformLocation(prog,'u_res');
    const uTime=gl.getUniformLocation(prog,'u_time');

    function resize(){
      const w=cv.parentElement.offsetWidth,h=cv.parentElement.offsetHeight;
      cv.width=w;cv.height=h;gl.viewport(0,0,w,h);
      gl.uniform2f(uRes,w,h);
    }
    resize();
    const __roLightfall=new ResizeObserver(resize);__roLightfall.observe(cv.parentElement);
    __cleanupFns.push(()=>__roLightfall.disconnect());

    let lightfallVisible=true;
    __cleanupFns.push(observeVisibility(cv.parentElement,v=>{lightfallVisible=v;}));

    const t0=performance.now();
    (function frame(){
      if(__destroyed)return;
      requestAnimationFrame(frame);
      if(!lightfallVisible)return; // this is a 39-iteration raymarch per pixel — skip it entirely off-screen
      gl.uniform1f(uTime,(performance.now()-t0)*.001);
      gl.drawArrays(gl.TRIANGLES,0,3);
    })();
  })();

  /* ── MEET THE CORE GRID (v10, photo-free) ── */
  (function(){
    // siNUsoid v10 Core Team — one lead per department, no photos.
    // To add a member's photo: paste the image URL (or base64 data URI) as the
    // `photo` value below — the card will show that photo instead of the icon
    // automatically. Leave it as null/commented to keep the icon.
    const MEMBERS=[
      {name:'Bharat Yadav',role:'Tech',icon:'tech',photo:null /* photo: 'PASTE_URL_HERE' */},
      {name:'Nulesh Sangwan',role:'Public Relations & Marketing',icon:'pr',photo:null /* photo: 'PASTE_URL_HERE' */},
      {name:'Navrang Choudhary',role:'Creative',icon:'creative',photo:null /* photo: 'PASTE_URL_HERE' */},
      {name:'Sai Kesava Santhosh',role:'Operations',icon:'ops',photo:null /* photo: 'PASTE_URL_HERE' */},
      {name:'Akbar Ali',role:'Content',icon:'content',photo:null /* photo: 'PASTE_URL_HERE' */},
      {name:'Riyan Saini',role:'Digital Design',icon:'design',photo:null /* photo: 'PASTE_URL_HERE' */},
      {name:'Arka Mukherjee',role:'Event Curation',icon:'event',photo:null /* photo: 'PASTE_URL_HERE' */},
      {name:'Lakshay Kumar Bhardwaj',role:'Sponsorship',icon:'sponsor',title:'Executive Head',photo:null /* photo: 'PASTE_URL_HERE' */},
      {name:'Preet Taneja',role:'Capture',icon:'capture',photo:null /* photo: 'PASTE_URL_HERE' */},
    ];

    // brand-palette gradient pairs — one unique pairing per member, in MEMBERS order
    const PALETTE=[
      ['#baf7ff','#8f6cff'], // Tech
      ['#ff62b7','#8f6cff'], // Public Relations & Marketing
      ['#5ffab8','#baf7ff'], // Creative
      ['#ffd36a','#ff62b7'], // Operations
      ['#7aa8ff','#5ffab8'], // Content
      ['#d6f8ff','#ffd36a'], // Digital Design
      ['#8f6cff','#7aa8ff'], // Event Curation
      ['#ffd36a','#fff4bb'], // Sponsorship (Executive Head)
      ['#ff62b7','#d6f8ff'], // Capture
    ];

    const ICONS={
      capture:'<circle cx="12" cy="13" r="3.6"/><path d="M4 8h3l1.6-2.4h6.8L17 8h3a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 4 8Z"/>',
      content:'<path d="M6 3.5h9l3 3V20a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 20V4a.5.5 0 0 1 .5-.5Z"/><path d="M9 10.5h6M9 14h6M9 17h3.5"/>',
      creative:'<path d="M12 3.5c-4.7 0-8.5 3.5-8.5 7.8 0 3.6 3 5.2 5.4 5.2h1a1.4 1.4 0 0 1 1 2.4l-.3.3a1 1 0 0 0 .9 1.6c4.9-.4 8.5-4.4 8.5-9.1 0-4.5-3.6-8.2-8-8.2Z"/><circle cx="8.2" cy="10.6" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="8.4" r=".9" fill="currentColor" stroke="none"/><circle cx="15.6" cy="10.8" r=".9" fill="currentColor" stroke="none"/>',
      design:'<rect x="4" y="4" width="10" height="10" rx="1.6"/><rect x="10.5" y="10.5" width="9" height="9" rx="1.6"/>',
      event:'<rect x="3.5" y="5" width="17" height="15" rx="1.8"/><path d="M3.5 9.5h17M8 3v3.4M16 3v3.4"/><path d="M8 13.2h2M11.5 13.2h2M15 13.2h2M8 16.4h2M11.5 16.4h2"/>',
      ops:'<circle cx="12" cy="12" r="2.8"/><path d="M12 4.2v2.4M12 17.4v2.4M19.8 12h-2.4M6.6 12H4.2M17.5 6.5l-1.7 1.7M8.2 15.8l-1.7 1.7M17.5 17.5l-1.7-1.7M8.2 8.2 6.5 6.5"/>',
      pr:'<path d="M4 11.5 17 6v12L4 12.5Z"/><path d="M17 9.4h2.2M17 14.6h2.2"/><path d="M7.4 12.6v3.2a1.6 1.6 0 0 0 1.6 1.6h.4a1.6 1.6 0 0 0 1.6-1.6v-2.4"/>',
      sponsor:'<circle cx="9" cy="12" r="5.2"/><circle cx="15" cy="12" r="5.2"/>',
      tech:'<path d="M8.5 8 4 12l4.5 4M15.5 8 20 12l-4.5 4M13.2 5.5l-2.4 13"/>',
    };

    function iconSVG(key){
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICONS[key]||ICONS.tech}</svg>`;
    }

    // 8 non-featured slot positions (col, row) in the 4-col × 3-row grid
    const SMALL_SLOTS=[
      {c:3,r:1},{c:4,r:1},
      {c:3,r:2},{c:4,r:2},
      {c:1,r:3},{c:2,r:3},
      {c:3,r:3},{c:4,r:3},
    ];

    const grid=document.getElementById('tcGrid');
    if(!grid)return;

    let featIdx=0;
    let isPaused=false;
    let cells=[];
    let flipTimeout=null;
    let pauseTimeout=null;

    function buildCell(m,isFeat,c1,c2){
      const el=document.createElement(isFeat?'div':'button');
      el.className='tc-cell '+(isFeat?'feat':'small');
      el.style.setProperty('--tc-c1',c1);
      el.style.setProperty('--tc-c2',c2);
      if(!isFeat){el.type='button';el.setAttribute('aria-label','View '+m.name);}

      el.innerHTML=`
        <div class="tc-role-bg">${m.role}</div>
        <div class="tc-avatar">${m.photo?`<img class="tc-avatar-img" src="${m.photo}" alt="${m.name}" loading="lazy"/>`:iconSVG(m.icon)}</div>
        ${isFeat?`
          <div class="tc-info">
            <div class="tc-info-text">
              <div class="tc-info-name">${m.name}</div>
              <div class="tc-info-role">${m.role}</div>
            </div>
            ${m.title?`<span class="tc-badge">★ ${m.title}</span>`:''}
          </div>
        `:`
          <div class="tc-hover"><span>${m.name}</span><em>${m.role}</em></div>
          <div class="tc-ring"></div>
        `}
      `;
      return el;
    }

    function applyGrid(){
      grid.innerHTML='';
      cells=[];
      let smallIdx=0;
      for(let i=0;i<MEMBERS.length;i++){
        const m=MEMBERS[i];
        const [c1,c2]=PALETTE[i%PALETTE.length];
        const isFeat=i===featIdx;
        const el=buildCell(m,isFeat,c1,c2);

        if(isFeat){
          el.style.gridColumn='1 / span 2';
          el.style.gridRow='1 / span 2';
        } else {
          const s=SMALL_SLOTS[smallIdx++];
          el.style.gridColumn=s.c+' / span 1';
          el.style.gridRow=s.r+' / span 1';
          el.addEventListener('click',()=>goTo(i));
        }
        cells.push(el);
        grid.appendChild(el);
      }
    }

    function goTo(idx){
      if(idx===featIdx)return;
      if(pauseTimeout)clearTimeout(pauseTimeout);
      isPaused=true;

      const prevFeat=cells[featIdx];
      if(prevFeat){prevFeat.classList.add('tc-flipping');setTimeout(()=>prevFeat.classList.remove('tc-flipping'),600);}

      setTimeout(()=>{
        featIdx=idx;
        applyGrid();
      },300);

      pauseTimeout=setTimeout(()=>{isPaused=false;},7000);
    }

    function autoNext(){
      if(__destroyed)return;
      if(!isPaused){
        featIdx=(featIdx+1)%MEMBERS.length;
        applyGrid();
      }
      flipTimeout=setTimeout(autoNext,3500);
    }

    applyGrid();
    flipTimeout=setTimeout(autoNext,3500);
    __cleanupFns.push(()=>{clearTimeout(flipTimeout);clearTimeout(pauseTimeout);});
  })();

  // ── ANTIGRAVITY CANVAS BACKGROUND FOR MEET THE CORE SECTION ──
  // Ported from AntiGravityCanvas: origin-anchored particles with mouse
  // repulsion + spring return, real elastic collisions between particles,
  // a drifting/twinkling dust layer, and a pulsating radial glow.
  (function initTcAntiGravity(){
    const canvas=document.getElementById('tcAntiGravityCanvas');
    if(!canvas)return;
    const section=canvas.closest('.tc-section');
    const ctx=canvas.getContext('2d');
    const countEl=section.querySelector('.tc-ag-count');
    const fpsEl=section.querySelector('.tc-ag-fps');

    const PARTICLE_DENSITY=0.00015;
    const BG_PARTICLE_DENSITY=0.00005;
    const MOUSE_RADIUS=180;
    const RETURN_SPEED=0.08;
    const DAMPING=0.82;
    const REPULSION_STRENGTH=1.2;
    // Collision checks below are O(n^2) — every particle is checked against
    // every other particle each frame. At the old cap of 320 that's up to
    // ~51,000 distance checks/frame (320*319/2), which on most desktop
    // viewports was maxed out constantly since 320 is reached well below
    // 1080p. 180 keeps the swarm looking just as dense visually while
    // cutting that to ~16,000 checks/frame (~3x less work per frame).
    const MAX_PARTICLES=180;
    const MAX_BG_PARTICLES=110;

    const randomRange=(min,max)=>Math.random()*(max-min)+min;

    let particles=[];
    let bgParticles=[];
    let cssW=0,cssH=0,dpr=1;
    const mouse={x:-1000,y:-1000,isActive:false};

    function initParticles(width,height){
      const count=Math.min(MAX_PARTICLES,Math.floor(width*height*PARTICLE_DENSITY));
      const arr=[];
      for(let i=0;i<count;i++){
        const x=Math.random()*width,y=Math.random()*height;
        arr.push({x,y,originX:x,originY:y,vx:0,vy:0,size:randomRange(1,2.5),color:Math.random()>0.9?'#4285F4':'#ffffff'});
      }
      particles=arr;

      const bgCount=Math.min(MAX_BG_PARTICLES,Math.floor(width*height*BG_PARTICLE_DENSITY));
      const bgArr=[];
      for(let i=0;i<bgCount;i++){
        bgArr.push({
          x:Math.random()*width,y:Math.random()*height,
          vx:(Math.random()-0.5)*0.08,vy:(Math.random()-0.5)*0.08,
          size:randomRange(0.5,1.5),alpha:randomRange(0.1,0.4),
          phase:Math.random()*Math.PI*2
        });
      }
      bgParticles=bgArr;

      if(countEl)countEl.textContent=(count+bgCount)+' entities';
    }

    function resize(){
      const rect=section.getBoundingClientRect();
      cssW=rect.width;cssH=rect.height;
      if(!cssW||!cssH)return;
      dpr=Math.min(window.devicePixelRatio||1,2);
      canvas.width=cssW*dpr;
      canvas.height=cssH*dpr;
      canvas.style.width=cssW+'px';
      canvas.style.height=cssH+'px';
      ctx.scale(dpr,dpr);
      initParticles(cssW,cssH);
    }
    resize();
    const __roAntiGravity=new ResizeObserver(resize);__roAntiGravity.observe(section);
    __cleanupFns.push(()=>__roAntiGravity.disconnect());

    let sectionVisible=true;
    __cleanupFns.push(observeVisibility(section,v=>{sectionVisible=v;}));

    let lastTime=0,frameCount=0;

    function animate(time){
      if(__destroyed)return;
      requestAnimationFrame(animate);
      if(!cssW||!cssH)return;
      if(!sectionVisible){lastTime=time;return;} // skip physics + the O(n^2) collision pass off-screen

      const delta=time-lastTime;
      lastTime=time;
      frameCount++;
      if(fpsEl&&delta>0&&frameCount%15===0){
        fpsEl.textContent=Math.round(1000/delta)+' FPS';
      }

      ctx.clearRect(0,0,cssW,cssH);

      // pulsating radial glow
      const centerX=cssW/2,centerY=cssH/2;
      const pulseOpacity=Math.sin(time*0.0008)*0.035+0.085;
      const gradient=ctx.createRadialGradient(centerX,centerY,0,centerX,centerY,Math.max(cssW,cssH)*0.7);
      gradient.addColorStop(0,`rgba(66,133,244,${pulseOpacity})`);
      gradient.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=gradient;
      ctx.fillRect(0,0,cssW,cssH);

      // drifting/twinkling dust
      ctx.fillStyle='#ffffff';
      for(let i=0;i<bgParticles.length;i++){
        const p=bgParticles[i];
        p.x+=p.vx;p.y+=p.vy;
        if(p.x<0)p.x=cssW;if(p.x>cssW)p.x=0;
        if(p.y<0)p.y=cssH;if(p.y>cssH)p.y=0;
        const twinkle=Math.sin(time*0.002+p.phase)*0.5+0.5;
        ctx.globalAlpha=p.alpha*(0.3+0.7*twinkle);
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fill();
      }
      ctx.globalAlpha=1.0;

      // phase 1: mouse repulsion + spring-to-origin forces
      for(let i=0;i<particles.length;i++){
        const p=particles[i];
        const dx=mouse.x-p.x,dy=mouse.y-p.y;
        const distance=Math.sqrt(dx*dx+dy*dy);
        if(mouse.isActive&&distance<MOUSE_RADIUS&&distance>0){
          const fx=dx/distance,fy=dy/distance;
          const force=(MOUSE_RADIUS-distance)/MOUSE_RADIUS;
          const repulsion=force*REPULSION_STRENGTH;
          p.vx-=fx*repulsion*5;
          p.vy-=fy*repulsion*5;
        }
        const springDx=p.originX-p.x,springDy=p.originY-p.y;
        p.vx+=springDx*RETURN_SPEED;
        p.vy+=springDy*RETURN_SPEED;
      }

      // phase 2: elastic collisions
      for(let i=0;i<particles.length;i++){
        for(let j=i+1;j<particles.length;j++){
          const p1=particles[i],p2=particles[j];
          const dx=p2.x-p1.x,dy=p2.y-p1.y;
          const distSq=dx*dx+dy*dy;
          const minDist=p1.size+p2.size;
          if(distSq<minDist*minDist){
            const dist=Math.sqrt(distSq);
            if(dist>0.01){
              const nx=dx/dist,ny=dy/dist;
              const overlap=minDist-dist;
              const pushX=nx*overlap*0.5,pushY=ny*overlap*0.5;
              p1.x-=pushX;p1.y-=pushY;
              p2.x+=pushX;p2.y+=pushY;
              const dvx=p1.vx-p2.vx,dvy=p1.vy-p2.vy;
              const velocityAlongNormal=dvx*nx+dvy*ny;
              if(velocityAlongNormal>0){
                const m1=p1.size,m2=p2.size,restitution=0.85;
                const impulseMagnitude=(-(1+restitution)*velocityAlongNormal)/(1/m1+1/m2);
                const impulseX=impulseMagnitude*nx,impulseY=impulseMagnitude*ny;
                p1.vx+=impulseX/m1;p1.vy+=impulseY/m1;
                p2.vx-=impulseX/m2;p2.vy-=impulseY/m2;
              }
            }
          }
        }
      }

      // phase 3: integrate + draw
      for(let i=0;i<particles.length;i++){
        const p=particles[i];
        p.vx*=DAMPING;p.vy*=DAMPING;
        p.x+=p.vx;p.y+=p.vy;
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        const velocity=Math.sqrt(p.vx*p.vx+p.vy*p.vy);
        const opacity=Math.min(0.3+velocity*0.1,1);
        ctx.fillStyle=p.color==='#ffffff'?`rgba(255,255,255,${opacity})`:p.color;
        ctx.fill();
      }
    }
    requestAnimationFrame(animate);

    canvas.addEventListener('mousemove',e=>{
      const rect=section.getBoundingClientRect();
      mouse.x=e.clientX-rect.left;
      mouse.y=e.clientY-rect.top;
      mouse.isActive=true;
    },{signal:__ac.signal});
    canvas.addEventListener('mouseleave',()=>{mouse.isActive=false;},{signal:__ac.signal});

    // staggered fade-up reveal for the header once it scrolls into view
    const header=section.querySelector('.tc-header');
    if(header&&'IntersectionObserver' in window){
      const io=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          if(entry.isIntersecting){header.classList.add('in-view');io.disconnect();}
        });
      },{threshold:0.3});
      io.observe(header);
      __cleanupFns.push(()=>io.disconnect());
    } else if(header){
      header.classList.add('in-view');
    }
  })();


  return () => {
    __destroyed = true;
    __ac.abort();
    __cleanupFns.forEach((fn) => fn());
  };
}

// Initializes the history-section logo carousel. Requires window.Swiper
// to be loaded first. Returns a cleanup function.
export function initHistoryCarousel() {
  const Swiper = window.Swiper;
  const swiper = new Swiper(".hist-swiper", {
    grabCursor: true,
    centeredSlides: true,
    loop: true,
    slidesPerView: "auto",
    spaceBetween: 18,
    autoplay: { delay: 2000, disableOnInteraction: false },
    pagination: { el: ".hist-swiper .swiper-pagination", clickable: true },
  });
  return () => swiper.destroy(true, true);
}
