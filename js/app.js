{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const G=window.gsap, ST=window.ScrollTrigger;
if(G&&ST)G.registerPlugin(ST);

/* ---------- data: add new projects to the end of a list. the "More coming" panel always follows the last one ---------- */
const VIDEO=[
 {t:'Neon Stage',d:'Anime music edit · Edit, effects',len:'0:15',k:2,c:['#ff2bd6','#1a0a3a','#2f5bff'],src:'media/neon-stage.mp4',tt:'https://www.tiktok.com/@l99l_killua_l99l/video/7521517859420376376',at:5,ar:720/900,x:"A short, high-energy edit: a neon concert stage, light flares, and a zoom-blur drop that hits on the beat.",tools:"Blurrr"},
 {t:'Tower Cranes',d:'YouTube explainer · Edit',len:'6:15',k:0,c:['#ffd23f','#2a2a2a','#0a0a0a'],yt:'1fGEgGhMdV4',x:"How Do Tower Cranes Appear Out of Nowhere?! A six-minute YouTube explainer for the SpotOn. channel about how tower cranes go up on a building site.",tools:"Blurrr"}
];
const DESIGN=[
 {t:'Luffy Figurine',d:'Digital illustration · Figurine concept',img:'media/luffy-figurine.jpg',pdf:'media/luffy-figurine.pdf',ar:1632/1056,bg:'#f4f4f1',p:'#fff',ink:'#111',x:"A Gear 5 Luffy figurine drawn in Illustrator: the pose from four angles, plus the stand and how the pieces fit together.",tools:"Illustrator"}
];

/* ---------- artwork ---------- */
const thumb=v=>v.src
 ?`<video class="th" src="${v.src}#t=${v.at||0}" muted loop playsinline preload="metadata" aria-hidden="true"></video>`
 :`<img class="th" src="https://i.ytimg.com/vi/${v.yt}/maxresdefault.jpg" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${v.yt}/mqdefault.jpg'" alt="" loading="lazy">`;
/* each card's shape follows its picture: wide thumbnails make wide cards, tall videos make narrow ones */
const arOf=x=>x.ar||(x.yt?16/9:1.5);
const vCard=v=>`<a class="pc" href="#video" data-c="Play" data-pop="v${VIDEO.indexOf(v)}" style="--ar:${arOf(v).toFixed(4)}"><div class="frame"><div class="in" data-par>${thumb(v)}</div><span class="play"></span><span class="dur">${v.len}</span></div><div class="pmeta"><div><h3>${v.t}</h3><p>${v.d}</p></div><span class="tag vid">Video</span></div></a>`;
const dCard=p=>`<a class="pc" href="#design" data-c="View" data-pop="d${DESIGN.indexOf(p)}" style="--ar:${arOf(p).toFixed(4)}"><div class="frame" style="background:${p.bg}"><div class="in" data-par><img class="dimg" src="${p.img}" alt="${p.t}" loading="lazy"></div></div><div class="pmeta"><div><h3>${p.t}</h3><p>${p.d}</p></div><span class="tag">Design</span></div></a>`;
/* always the last panel in a strip */
const moreCard=()=>`<div class="pc more"><div class="frame"><svg data-star="10" data-ink="var(--acc)" viewBox="-110 -110 220 220" aria-hidden="true"></svg><h3 class="d">More<br>coming</h3></div><div class="pmeta"><div><h3>Next up</h3><p>New work is on the way.</p></div><span class="tag">Soon</span></div></div>`;
const strip=(cards,full)=>`<div class="hz${full?' full':''}"><div class="hz-t">${cards.join('')}${moreCard()}</div></div>`;
const count=n=>`${n} project${n===1?'':'s'}`;
const STAR='<svg viewBox="-100 -100 200 200"><polygon points="0,-100 18,-34 71,-71 34,-18 100,0 34,18 71,71 18,34 0,100 -18,34 -71,71 -34,18 -100,0 -34,-18 -71,-71 -18,-34"/></svg>';
const mq=w=>`<div class="mq" aria-hidden="true"><div class="mq-t" data-mq>${[0,1].map(()=>w.map((x,k)=>`<span class="${k%2?'o':''}">${x}</span>${STAR}`).join('')).join('')}</div></div>`;

/* ---------- pages ---------- */
const P={
home:()=>`
<section class="hero wrap">
 <div class="hrow"><p class="lab">Video editor &amp; graphic designer</p><p class="lab">Portfolio 2026</p></div>
 <svg class="hstar" data-star="12" viewBox="-110 -110 220 220" aria-hidden="true"></svg>
 <div class="hcard glass"><span class="live"></span><div><b>Open for projects</b><span>Video edits, design, 3D</span></div></div>
 <h1 class="d htitle" id="ht"><span class="ln"><span>Video that</span></span><span class="ln"><span>moves<span class="o1">.</span></span></span><span class="ln r"><span>Design that</span></span><span class="ln r"><span>stays<span class="o2">.</span></span></span></h1>
 <div class="hfoot"><span class="cue"><i></i>Scroll to explore</span><p class="lead">I’m Vlad, a multi-skilled designer and video editor with a passion for creativity. I create stories that keep viewers watching until the very end, and designs people remember. One person, the whole project.</p></div>
</section>
${mq(['Video editing','Brand identity','Motion graphics','Posters','Colour grading','Social content'])}
<section class="band wrap">
 <div class="sh"><h2 class="d" data-split>Pick a<br>side.</h2><p class="mute">Two crafts, one eye. Step into the edit suite or the print studio.</p></div>
 <div class="doors">
  <a class="door v" href="#video" data-c="Watch"><div class="dtop"><span>${count(VIDEO.length)}</span><span class="arrow">↗</span></div><svg class="shape" data-star="9" data-ink="#8a0a1d" viewBox="-110 -110 220 220" aria-hidden="true"></svg><div><h3 class="d">Video<br>editing</h3><p>Docs, brand films, music videos and social series.</p></div></a>
  <a class="door g" href="#design" data-c="Look"><div class="dtop"><span>${count(DESIGN.length)}</span><span class="arrow">↗</span></div><svg class="shape" data-blob data-ink="#1c35c9" viewBox="-110 -110 220 220" aria-hidden="true"></svg><div><h3 class="d">Graphic<br>design</h3><p>Identities, posters, packaging and editorial.</p></div></a>
 </div>
</section>
<section class="band" style="padding-top:0">
 <div class="wrap sh"><h2 class="d" data-split>Selected<br>work</h2><p class="mute">Keep scrolling, the reel slides sideways.</p></div>
 ${strip([vCard(VIDEO[0]),dCard(DESIGN[0]),vCard(VIDEO[1])])}
</section>
<section class="band wrap" style="padding-top:0">
 <div class="obox"><div class="sh"><h2 class="d" data-split>What I<br>can offer</h2><p class="mute">Hire me for one piece, or for the whole launch: the film, the look and everything in between.</p></div>
 <div class="svc">${[
  ['Video editing','Story-first cuts for docs, ads, YouTube and events.','Edit'],
  ['Motion & titles','Animated type, lower thirds, logo stings.','Motion'],
  ['Colour & sound','Grading and audio clean-up so it feels finished.','Finish'],
  ['Brand identity','Logos, type, colour and the rules that hold them.','Design'],
  ['Print & posters','Posters, packaging, zines and merch.','Print'],
  ['Social content','Vertical edits, thumbnails and templates that match.','Social']
 ].map(s=>`<div class="sv" data-rv><h3 class="d">${s[0]}</h3><p class="mute">${s[1]}</p><span class="k">${s[2]}</span></div>`).join('')}</div></div>
</section>
<section class="band wrap" style="padding-top:0">
 <div class="ab"><div><p class="lab" style="margin-bottom:16px">A little about me</p><h2 class="d" data-split>Big ideas.<br>Sharp cuts<b>.</b></h2><p>I move between the timeline and the artboard every day. That means your video and your visuals come from the same head, so they look and feel like one brand.</p><div class="chips"><span>Video editing</span><span>Motion</span><span>Identity</span><span>Print</span></div><p style="margin-top:28px"><a class="btn o" href="#about">More about me ↗</a></p></div>
 <svg class="atom" data-bolt data-c="Zap" viewBox="-110 -110 220 220" aria-hidden="true"></svg></div>
</section>`,

video:()=>`
<section class="ph wrap">
 <svg class="blob" data-star="7" data-ink="#ef1d36" viewBox="-110 -110 220 220" aria-hidden="true"></svg>
 <p class="lab">Work / Video editing</p>
 <h1 class="d" data-split>Cut to<br>the feel<b>.</b></h1>
 <div class="sub"><span class="cue"><i></i>Scroll to the films</span><p>Pacing, rhythm and the right frame at the right moment. I edit, grade and finish films from 15 seconds to 15 minutes.</p></div>
</section>
<section class="beat">
 <div class="wrap sh"><h2 class="d" data-split>Every cut<br>lands on<br>the beat</h2><p class="mute">Click the sound wave to drop the beat. Move along it to turn it up.</p></div>
 <canvas data-beat data-c="Click" aria-hidden="true"></canvas>
</section>
${mq(['Edit','Grade','Sound','Motion','Deliver'])}
<section class="work"><div class="wrap sh"><h2 class="d" data-split>Projects</h2><p class="mute">They slide sideways. Click one to watch it.</p></div>${strip(VIDEO.map(vCard),1)}</section>`,

design:()=>`
<section class="ph wrap">
 <svg class="blob" data-blob data-ink="#2f5bff" viewBox="-110 -110 220 220" aria-hidden="true"></svg>
 <p class="lab">Work / Graphic design</p>
 <h1 class="d" data-split>Graphic<br>by design<b>.</b></h1>
 <div class="sub"><span class="cue"><i></i>Scroll to the work</span><p>Bold identities, expressive type and tactile print. Graphic design with a point of view, and a little room to play.</p></div>
</section>
<section class="beat">
 <div class="wrap sh"><h2 class="d" data-split>Every dot<br>has its<br>place</h2><p class="mute">Click the word to print the next one. Move across it to push the ink.</p></div>
 <canvas data-dots data-c="Click" aria-hidden="true"></canvas>
</section>
${mq(['Identity','Typography','Posters','Packaging','Editorial'])}
<section class="work"><div class="wrap sh"><h2 class="d" data-split>Projects</h2><p class="mute">They slide sideways. Click one to see it up close.</p></div>${strip(DESIGN.map(dCard),1)}</section>`,

about:()=>`
<section class="ph wrap">
 <svg class="blob" data-bolt data-c="Zap" viewBox="-110 -110 220 220" aria-hidden="true"></svg><div class="blob hit" data-c="Zap" aria-hidden="true"></div>
 <p class="lab">About</p>
 <h1 class="d" data-split>Hi, I’m<br>Vlad<b>.</b></h1>
</section>
<section class="wrap" style="padding-bottom:clamp(56px,9vw,140px)"><p class="say" id="say">I’m a multi-skilled creative who works in two languages: moving image and graphic design. I edit films that hold attention, then build the posters, logos and social pieces that carry the same idea. You get one voice from the first frame to the last print.</p></section>
<section class="wrap" style="padding-bottom:clamp(56px,9vw,140px)">
 <div class="sh"><h2 class="d" data-split>What you<br>get</h2><p class="mute">Pick from either side, or both. Everything is made to fit together.</p></div>
 <div class="offer">
  <div class="ofc r" data-rv><h3 class="d">Video</h3><ul>${[['Editing','Docs, ads, YouTube'],['Motion graphics','Titles, logo stings'],['Colour grading','Look and match'],['Sound clean-up','Dialogue, music mix'],['Social cut-downs','9:16, 1:1, 16:9']].map(x=>`<li><span>${x[0]}</span><span>${x[1]}</span></li>`).join('')}</ul></div>
  <div class="ofc b" data-rv><h3 class="d">Design</h3><ul>${[['Brand identity','Logo, type, colour'],['Posters & print','Events, campaigns'],['Packaging','Labels, boxes'],['Editorial','Zines, magazines'],['Templates','Social, decks']].map(x=>`<li><span>${x[0]}</span><span>${x[1]}</span></li>`).join('')}</ul></div>
 </div>
</section>
<section class="wrap" style="padding-bottom:clamp(56px,9vw,140px)">
 <div class="sh"><h2 class="d" data-split>How we’ll<br>work together</h2><p class="mute">Four steps, from your first message to the finished files. Each one shows what you do and what you get.</p></div>
 <ol class="steps"><span class="rail" aria-hidden="true"><i></i></span>${[
  ['Tell me your idea','You write to me about your project. I read it, ask questions, and turn it into a short plan.','Share your goal, your audience and your deadline.','A short, clear plan.','<circle cx="28" cy="28" r="22" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="28" cy="28" r="8" fill="#ef1d36"/>'],
  ['Pick a direction','Before the real work starts, I show you moodboards, first sketches or a rough cut, so there are no surprises later.','Choose the one that feels right.','A look we both agree on.','<path d="M6 46 L28 8 L50 46Z" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="28" cy="34" r="6" fill="#2f5bff"/>'],
  ['I make it, you review it','I build the full edit or design and send it to you. Then I change what you want changed.','Tell me what to fix. Two rounds of changes are included.','The finished piece, approved by you.','<rect x="6" y="6" width="44" height="44" rx="10" fill="none" stroke="currentColor" stroke-width="4"/><rect x="20" y="20" width="16" height="16" fill="#ef1d36"/>'],
  ['Get your files','I export everything and send it over, ready to post or print.','Download and share it.','Final files in every size you need, plus the source files.','<path d="M28 4 L33 22 L52 28 L33 34 L28 52 L23 34 L4 28 L23 22Z" fill="#2f5bff"/>']
 ].map((s,i)=>`<li class="stp"><span class="num">${i+1}</span><div class="step glass"><div class="st-h"><svg viewBox="0 0 56 56" aria-hidden="true">${s[4]}</svg><div><p class="lab">Step ${i+1} of 4</p><h3>${s[0]}</h3></div></div><p class="st-d">${s[1]}</p><dl><div><dt>You do</dt><dd>${s[2]}</dd></div><div><dt>You get</dt><dd>${s[3]}</dd></div></dl></div></li>`).join('')}</ol>
 <p class="st-go"><a class="btn o" href="#talk" data-ask>Start with step 1 ↗</a></p>
</section>
<section class="wrap" style="padding-bottom:clamp(56px,9vw,140px)">
 <div class="sh"><h2 class="d" data-split>Tools</h2></div>
 <div class="tools">${['Illustrator','Photoshop','InDesign','Blender','Blurrr','CapCut','PowerPoint'].map(t=>`<span role="button" tabindex="0" data-tool="${t}" data-c="Info" aria-haspopup="dialog">${ico(t)}${t}</span>`).join('')}</div>
</section>`
};

/* ---------- living shapes ---------- */
const NS='http://www.w3.org/2000/svg';
let shapes=[], vel=0, mouse={x:-1e4,y:-1e4};
function mkStar(svg){
 const n=+svg.dataset.star||12, ink=svg.dataset.ink||'var(--ink)';
 svg.innerHTML=`<polygon fill="${ink}"/><circle r="15" fill="${svg.closest('.door')?'transparent':'var(--bg)'}"/>`;
 const poly=svg.firstChild, dot=svg.lastChild, seed=Math.random()*9;
 return t=>{
  const r=svg._r||{left:0,top:0,width:1,height:1}, cx=r.left+r.width/2, cy=r.top+r.height/2;
  const ma=Math.atan2(mouse.y-cy,mouse.x-cx), md=Math.hypot(mouse.x-cx,mouse.y-cy)/(r.width||1);
  const near=Math.max(0,1-Math.max(0,md-.3)/1.2), rot=t*.12+seed+window.scrollY*.0012, boost=Math.min(Math.abs(vel)*.006,.16);
  let pts='';
  for(let k=0;k<n*2;k++){
   const a=k*Math.PI/n+rot;
   let R;
   if(k%2===0){
    const pull=Math.pow(Math.max(0,Math.cos(a-ma)),8)*.22*near;
    R=100*(.84+.1*Math.sin(t*1.7+k*.8+seed)+boost+pull);
   }else R=100*(.38+.05*Math.sin(t*2.3+k*1.3));
   pts+=(Math.cos(a)*R).toFixed(1)+','+(Math.sin(a)*R).toFixed(1)+' ';
  }
  poly.setAttribute('points',pts);
  dot.setAttribute('r',(14+3*Math.sin(t*3)).toFixed(1));
 };
}
/* lightning bolt: floats and leans toward the mouse, crackles with small sparks on hover, strikes from the sky on click */
let boltId=0;
const BOLT='M-10,-100 L48,-100 L14,-24 L54,-24 L-32,102 L-8,12 L-50,12 Z';
const BOLT_PTS=[[-10,-100],[48,-100],[14,-24],[54,-24],[-32,102],[-8,12],[-50,12]];
function jag(x1,y1,x2,y2,disp,depth){
 let pts=[[x1,y1],[x2,y2]];
 for(let i=0;i<depth;i++){
  const n=[];
  for(let k=0;k<pts.length-1;k++){const a=pts[k],b=pts[k+1],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,o=(Math.random()-.5)*disp;n.push(a,[(a[0]+b[0])/2-dy/l*o,(a[1]+b[1])/2+dx/l*o])}
  n.push(pts[pts.length-1]);pts=n;disp/=2;
 }
 return pts;
}
/* official app logos for the tools lists (media/logos) */
const LOGO={Illustrator:'illustrator.svg',Photoshop:'photoshop.svg',InDesign:'indesign.svg',PowerPoint:'powerpoint.svg',Blender:'blender.svg',Blurrr:'blurrr.png',CapCut:'capcut.svg'};
/* what each tool is, for the pop-up you get by clicking a tool */
const TOOL={
 Illustrator:{k:'Vector design · Adobe',w:"Adobe’s vector drawing app. Artwork is built from paths instead of pixels, so it stays sharp at any size, from an app icon to a billboard.",u:"Logos, posters and illustrations like the Luffy figurine.",a:'https://www.adobe.com/products/illustrator.html'},
 Photoshop:{k:'Image editing · Adobe',w:"Adobe’s pixel editor for photos and digital art: retouching, colour, masks, and layering many images into one picture.",u:"Photo clean-up, composites, textures and thumbnails.",a:'https://www.adobe.com/products/photoshop.html'},
 InDesign:{k:'Page layout · Adobe',w:"Adobe’s layout app for anything with pages: magazines, books, brochures and print-ready posters, with precise control over type and grids.",u:"Zines, editorial spreads and print files.",a:'https://www.adobe.com/products/indesign.html'},
 Blender:{k:'3D · Free and open source',w:"A free, open-source 3D suite that covers modelling, sculpting, animation, simulation and rendering in one program.",u:"3D objects and scenes for edits and designs.",a:'https://www.blender.org/'},
 Blurrr:{k:'Video editing · Phone app',w:"A phone video editor made for music edits. It has velocity edits with time remapping, effects that hit on the beat, transitions, and ready-made shapes and graphic animations.",u:"My edits, including Neon Stage and Tower Cranes.",a:'https://apps.apple.com/app/id1591007143'},
 CapCut:{k:'Video editing · Phone, desktop and web',w:"A free video editor from ByteDance with templates, auto captions, effects and quick exports for TikTok, Reels and Shorts.",u:"Quick social cuts and captions.",a:'https://www.capcut.com/'},
 PowerPoint:{k:'Presentations · Microsoft',w:"Microsoft’s slide app for building decks with text, images, charts and simple animation.",u:"Pitch decks and presentations.",a:'https://www.microsoft.com/microsoft-365/powerpoint'}
};
const ico=t=>LOGO[t]?`<img class="ti${t==='Blurrr'?' sq':''}" src="media/logos/${LOGO[t]}" alt="" width="24" height="24" loading="lazy">`:'';
function mkBolt(svg){
 const home=svg.classList.contains('atom'), id='blt'+(++boltId), HD=15, K=home?.6:1; /* K keeps the big home bolt's sparks as small as the ones on About */
 svg._gb=1;
 svg.innerHTML=`<defs><path id="${id}p" d="${BOLT}"/><filter id="${id}" filterUnits="userSpaceOnUse" x="-220" y="-220" width="440" height="440"><feGaussianBlur stdDeviation="16"/></filter><radialGradient id="${id}g"><stop offset="0" style="stop-color:var(--boltc,var(--acc));stop-opacity:.55"/><stop offset=".35" style="stop-color:var(--boltc,var(--acc));stop-opacity:.3"/><stop offset=".65" style="stop-color:var(--boltc,var(--acc));stop-opacity:.1"/><stop offset="1" style="stop-color:var(--boltc,var(--acc));stop-opacity:0"/></radialGradient></defs>
<circle class="halo" r="170" fill="url(#${id}g)" opacity=".55"/>
<g class="arcs" fill="none" style="stroke:var(--arcc,#fff)" stroke-linecap="round" stroke-linejoin="round"></g>
<g class="bz"><use class="bglow" href="#${id}p" fill="var(--boltc,var(--acc))" filter="url(#${id})" opacity=".45"/><path class="ol" fill="#000" stroke="#000" stroke-width="9" stroke-linejoin="round"/>${BOLT_PTS.map(()=>'<path class="wall" stroke-width="1" stroke-linejoin="round"/>').join('')}<path class="face" fill="var(--ink)" stroke="#000" stroke-width="3" stroke-linejoin="round"/></g>`;
 const bz=svg.querySelector('.bz'), glow=svg.querySelector('.bglow'), halo=svg.querySelector('.halo'), arcs=svg.querySelector('.arcs');
 if(home)glow.remove();
 const walls=$$('.wall',svg), face=svg.querySelector('.face'), outl=svg.querySelector('.ol');
 /* side walls, one per edge: q = which way it faces, sh = how light it is (edges facing up are lighter) */
 const EDGE=BOLT_PTS.map((a,i)=>{const b=BOLT_PTS[(i+1)%BOLT_PTS.length], dx=b[0]-a[0], dy=b[1]-a[1];return{a,b,q:dy,sh:dx/Math.hypot(dx,dy)*26}});
 const poly=p=>'M'+p.map(v=>v[0].toFixed(2)+','+v[1].toFixed(2)).join('L')+'Z';
 let hov=0, e=0, hit=0, n=0, lastT=0, gl=.3, spin0=-9, yaw=0;
 const p0=()=>Math.max(e,hit);
 /* on About a clear layer lies over the bolt, so the page text never blocks a click */
 const cover=svg.parentNode.querySelector('.hit');
 for(const el of cover?[svg,cover]:[svg]){
  el.addEventListener('pointerenter',()=>hov=1);
  el.addEventListener('pointerleave',()=>hov=0);
  el.addEventListener('click',()=>{hit=1;spin0=performance.now()/1000;strike(svg)});
 }
 /* a few sparks jumping off the edges of the bolt */
 const spark=(count,len)=>{
  let h='';
  for(let i=0;i<count;i++){
   const k=Math.floor(Math.random()*BOLT_PTS.length), a=BOLT_PTS[k], b=BOLT_PTS[(k+1)%BOLT_PTS.length], u=Math.random();
   const x=a[0]+(b[0]-a[0])*u, y=a[1]+(b[1]-a[1])*u, ang=Math.atan2(y,x)+(Math.random()-.5)*1.4, L=len*K*(.6+Math.random()*.7);
   const pts=jag(x,y,x+Math.cos(ang)*L,y+Math.sin(ang)*L,L*.5,4);
   h+=`<polyline points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" stroke-width="${((1+Math.random()*1.4)*K).toFixed(1)}"/>`;
  }
  arcs.innerHTML=h;
 };
 return t=>{
  const dt=Math.min(.05,t-(lastT||t));lastT=t;n++;
  e+=(hov-e)*Math.min(1,dt*4);hit=Math.max(0,hit-dt*1.2);gl+=((.3+.08*Math.sin(t*1.8)+p0()*.35)-gl)*Math.min(1,dt*3);
  const p=Math.max(e,hit), r=svg._r||{left:0,top:0,width:1,height:1};
  const mx=Math.max(-1,Math.min(1,(mouse.x-r.left-r.width/2)/innerWidth*2));
  /* turn: follows the mouse and sways; a click fires a very fast 360 right away and stops clean */
  const s=Math.min(1,(t-spin0)/.32), spin=s<1?Math.PI*2*(1-(1-s)*(1-s)):0;
  yaw+=((mx*.55+Math.sin(t*.8)*.3)-yaw)*Math.min(1,dt*3);
  const th=yaw+spin, c=Math.cos(th), sn=Math.sin(th), dir=c>=0?1:-1;
  /* one solid shape: side walls join the back edge to the front edge, then the front face goes on top */
  const f=HD*dir*sn, bk=-f, lit=150+50*Math.abs(sn);
  const at=(p,o)=>[p[0]*c+o,p[1]], quad=w=>poly([at(w.a,f),at(w.b,f),at(w.b,bk),at(w.a,bk)]);
  const front=poly(BOLT_PTS.map(p=>at(p,f)));
  let all=front+poly(BOLT_PTS.map(p=>at(p,bk)));
  EDGE.forEach((w,i)=>{
   const d=quad(w), on=w.q*dir*(bk-f)>0;
   all+=w.q*dir>0?d:quad({a:w.b,b:w.a}); /* same winding everywhere, so no holes */
   walls[i].setAttribute('d',on?d:'');
   if(on){const v=Math.round(lit+w.sh), g=`rgb(${v},${v},${v-4})`;walls[i].setAttribute('fill',g);walls[i].setAttribute('stroke',g)}
  });
  face.setAttribute('d',front);outl.setAttribute('d',all);
  if(!home)glow.setAttribute('transform',`scale(${(.35+.65*Math.abs(c)).toFixed(3)},1)`);
  const jx=Math.sin(t*23)*1.2*p, jy=Math.cos(t*19)*1.2*p;
  bz.setAttribute('transform',`translate(${jx.toFixed(1)},${(Math.sin(t*1.6)*6+jy).toFixed(1)}) rotate(${(Math.sin(t*1.1)*3).toFixed(1)}) scale(${(1+p*.04).toFixed(3)})`);
  if(!home)glow.setAttribute('opacity',gl.toFixed(3));
  halo.setAttribute('opacity',Math.min(1,(.5+gl*.6+p*.35)*(home?1.35:1)).toFixed(3));halo.setAttribute('r',(165+p*25+Math.sin(t*1.8)*6).toFixed(1));
  if(p>.05){if(n%7===0){spark(hit>.1?4:2,hit>.1?55:34);arcs.setAttribute('opacity',(p*.75).toFixed(2))}}
  else if(Math.random()<.006){spark(1,26);arcs.setAttribute('opacity','.7')}
  else if(n%8===0&&arcs.firstChild)arcs.innerHTML='';
 };
}
/* the strike: short forked lightning just above the icon, a soft flash and a shake. never taller than REACH, so it is the same size on every page */
const REACH=250;
let zap=null, zc=null;
function strike(svg){
 if(RM)return;
 if(!zap){zap=document.createElement('canvas');zap.className='zap';zap.setAttribute('aria-hidden','true');document.body.appendChild(zap);zc=zap.getContext('2d')}
 const d=Math.min(devicePixelRatio||1,2), W=innerWidth, H=innerHeight;
 zap.width=W*d;zap.height=H*d;zc.setTransform(d,0,0,d,0,0);
 const r=svg.getBoundingClientRect(), tx=r.left+r.width/2, ty=r.top+r.height*.3;
 const acc=getComputedStyle(svg).getPropertyValue('--boltc').trim()||getComputedStyle(document.documentElement).getPropertyValue('--acc').trim()||'#2f5bff', core='#fff';
 const top=Math.max(-20,ty-REACH), far=top>-20, wide=far?REACH*1.5:W*.7;
 const make=()=>{
  const out=[];
  for(let m=0;m<2;m++){
   const sx=tx+(Math.random()-.5)*wide, main=jag(sx,top,tx+(Math.random()-.5)*20,ty,far?90:160,7);
   out.push({p:main,w:m?2.4:4});
   for(let b=0;b<3;b++){
    const i=Math.floor(main.length*(.15+Math.random()*.6)), s=main[i], a=Math.atan2(ty-s[1],tx-s[0])+(Math.random()<.5?-1:1)*(.5+Math.random()*.7), L=far?40+Math.random()*90:80+Math.random()*220;
    out.push({p:jag(s[0],s[1],s[0]+Math.cos(a)*L,s[1]+Math.sin(a)*L,L*.45,5),w:1.2});
   }
  }
  return out;
 };
 let bolts=make();const t0=performance.now();
 const line=(pts)=>{zc.beginPath();zc.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)zc.lineTo(pts[i][0],pts[i][1]);zc.stroke()};
 const draw=now=>{
  const k=(now-t0)/900;
  zc.clearRect(0,0,W,H);
  if(k>=1){zap.style.opacity=0;return}
  zap.style.opacity=1;
  if(k>.28&&k<.31)bolts=make(); /* a second, quick restrike */
  const on=!(k>.18&&k<.26)&&!(k>.5&&k<.56), a=Math.pow(1-k,1.6);
  if(k<.3){zc.fillStyle=`rgba(255,255,255,${((.3-k)/.3*.14).toFixed(3)})`;zc.fillRect(0,0,W,H)}
  if(on){
   zc.lineCap='round';zc.lineJoin='round';
   for(const b of bolts){
    zc.globalAlpha=a*.35;zc.strokeStyle=acc;zc.lineWidth=b.w*4;zc.shadowColor=acc;zc.shadowBlur=22;line(b.p);
    zc.shadowBlur=0;zc.globalAlpha=a;zc.strokeStyle=core;zc.lineWidth=b.w;line(b.p);
   }
   zc.globalAlpha=1;
   /* when it starts in mid-air, its top fades in from nothing */
   if(far){const g=zc.createLinearGradient(0,top-60,0,top+REACH*.55);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');zc.globalCompositeOperation='destination-out';zc.fillStyle=g;zc.fillRect(0,0,W,top+REACH*.55);zc.globalCompositeOperation='source-over'}
  }
  requestAnimationFrame(draw);
 };
 requestAnimationFrame(draw);
 const sec=svg.closest('section');
 if(G&&sec)G.fromTo(sec,{x:0},{keyframes:{x:[-4,3,-2,1,0]},duration:.4,ease:'none',clearProps:'transform'});
}
function mkBlob(svg){
 const ink=svg.dataset.ink||'var(--red)', N=9;
 svg.innerHTML=`<path fill="${ink}"/><circle r="14" fill="var(--bg)"/>`;
 const path=svg.firstChild, dot=svg.lastChild;
 return t=>{
  const p=[];
  for(let k=0;k<N;k++){const a=k/N*Math.PI*2+t*.15,R=78+12*Math.sin(t*1.3+k*1.7)+8*Math.sin(t*.7+k*3.1)+Math.min(Math.abs(vel)*.4,14);p.push([Math.cos(a)*R,Math.sin(a)*R]);}
  let d=`M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
  for(let k=0;k<N;k++){const a=p[(k-1+N)%N],b=p[k],c=p[(k+1)%N],e=p[(k+2)%N];d+=`C${(b[0]+(c[0]-a[0])/6).toFixed(1)},${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)},${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`;}
  path.setAttribute('d',d+'Z');
  dot.setAttribute('cx',(Math.sin(t*.9)*22).toFixed(1));dot.setAttribute('cy',(Math.cos(t*1.1)*16).toFixed(1));
 };
}
/* a sound wave that keeps a beat. bars rise around the cursor, scrolling makes it louder, and a click sends a hit out both ways */
function mkBeat(cv){
 const x=cv.getContext('2d'), hits=[];
 const red=getComputedStyle(cv).getPropertyValue('--red').trim()||'#ef1d36';
 let W=0,H=0,D=1,now=1,loud=0;
 cv.addEventListener('pointerdown',e=>{hits.push({x:e.clientX-cv.getBoundingClientRect().left,t:now});if(hits.length>6)hits.shift()});
 return t=>{
  now=t;
  const r=cv._r||cv.getBoundingClientRect(), d=Math.min(devicePixelRatio||1,2);
  if(r.width!==W||r.height!==H||d!==D){W=r.width;H=r.height;D=d;cv.width=W*d;cv.height=H*d}
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
  const step=W<700?11:16, bw=step*.56, n=Math.ceil(W/step), mx=mouse.x-r.left;
  const over=mouse.y>r.top-40&&mouse.y<r.top+r.height+40;
  const kick=Math.exp(-(t*2%1)*5); /* 120 beats a minute */
  loud+=(Math.min(Math.abs(vel)*.012,.35)-loud)*.12;
  while(hits.length&&t-hits[0].t>1.8)hits.shift();
  for(let i=0;i<n;i++){
   const bx=(i+.5)*step, shape=Math.abs(Math.sin(i*.37)*Math.sin(i*.113+1.2)*.7+Math.sin(i*1.9)*.3);
   let h=.05+shape*(.26+.2*kick+loud)+.02*Math.sin(t*3+i*.6), hot=0;
   if(over)hot=Math.exp(-Math.pow((bx-mx)/(W*.05+30),2));
   for(const q of hits){const a=t-q.t, f=a*W*.75;hot=Math.max(hot,Math.exp(-Math.pow((Math.abs(bx-q.x)-f)/55,2))*(1-a/1.8))}
   h=Math.min(.98,h+hot*(.34+shape*.3+.12*kick));
   const ph=Math.max(bw,h*H);
   const bar=c=>{x.fillStyle=c;x.beginPath();if(x.roundRect)x.roundRect(bx-bw/2,(H-ph)/2,bw,ph,bw/2);else x.rect(bx-bw/2,(H-ph)/2,bw,ph);x.fill()};
   x.globalAlpha=1;bar(red);
   if(hot>.02){x.globalAlpha=Math.min(1,hot*1.2);bar('#f2f1ec')}
  }
  x.globalAlpha=1;
 };
}
/* a halftone print: rows of ink dots that spell a word. they swell around the cursor, and a click rolls the next word out from that spot */
const WORDS=['Shape','Colour','Type','Print'];
function mkDots(cv){
 const x=cv.getContext('2d'), st=getComputedStyle(cv), blue=st.getPropertyValue('--blue').trim()||'#2f5bff';
 let W=0,H=0,D=1,g=8,cols=0,rows=0,cur=null,next=null,w=0,t0=-9,ox=0,oy=0,now=1,hover=0,shown=RM,was,dots;
 /* how much ink each dot holds for a word, read from the word drawn very small */
 const ink=i=>{
  const c=document.createElement('canvas');c.width=cols;c.height=rows;
  const q=c.getContext('2d',{willReadFrequently:true}), tx=WORDS[i%WORDS.length].toUpperCase();
  q.font='900 100px "Inter Tight",sans-serif';
  const k=Math.min(cols*.9/q.measureText(tx).width,rows*.82/73); /* capitals are about 73 tall at size 100 */
  q.font='900 '+100*k+'px "Inter Tight",sans-serif';q.textAlign='center';q.fillText(tx,cols/2,rows/2+36.5*k);
  const d=q.getImageData(0,0,cols,rows).data, o=new Float32Array(cols*rows);
  for(let n=0;n<o.length;n++)o[n]=d[n*4+3]/255;
  return o;
 };
 document.fonts&&document.fonts.load('900 40px "Inter Tight"').then(()=>{W=0});
 cv.addEventListener('click',e=>{if(next)cur=next;const r=cv.getBoundingClientRect();ox=e.clientX-r.left;oy=e.clientY-r.top;next=ink(++w);t0=now});
 /* one ready-made dot per colour, placed at any size: far cheaper than drawing circles */
 const dot=c=>{const b=document.createElement('canvas');b.width=b.height=32;const q=b.getContext('2d');q.fillStyle=c;q.arc(16,16,16,0,6.2832);q.fill();return b};
 return t=>{
  if(t===1&&!RM)return; /* the first, off-screen call */
  now=t;
  const r=cv._r||cv.getBoundingClientRect(), d=Math.min(devicePixelRatio||1,1.5);
  if(r.width!==W||r.height!==H||d!==D){
   W=r.width;H=r.height;D=d;cv.width=W*d;cv.height=H*d;
   g=Math.round((W<700?6.5:Math.max(12,W/120))*D); /* whole pixels, so each dot owns its own little square */
   cols=Math.ceil(cv.width/g);rows=Math.ceil(cv.height/g);
   dots=dots||[dot(blue),dot('#f2f1ec')];was=new Float32Array(cols*rows).fill(-1);
   cur=ink(w);next=null;
   if(!shown){next=cur;cur=new Float32Array(cols*rows);t0=t;ox=W/2;oy=H/2} /* the first word rolls in from the middle */
  }
  const mx=(mouse.x-r.left)*D, my=(mouse.y-r.top)*D, over=my>-60*D&&my<cv.height+60*D;
  const h0=hover;hover+=((over?1:0)-hover)*.14;if(hover<.01)hover=0;
  if(!next&&!hover&&!h0&&was[0]>=0)return; /* nothing to do: cost is zero */
  const front=(t-t0)*cv.width*.9, R=cv.width*.045+40*D, R2=R*R;
  if(next&&front>Math.hypot(cv.width,cv.height)+260*D){cur=next;next=null;shown=true}
  const cx=ox*D, cy=oy*D, band=60*D;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const px=(i+.5)*g, py=(j+.5)*g, n=j*cols+i;
   let v=cur[n], lift=0;
   if(next){const f=front-Math.hypot(px-cx,py-cy);if(f>0)v=next[n];if(f<band*3&&f>-band*3)lift=Math.exp(-f*f/(band*band))}
   if(hover){const dx=px-mx, dy=py-my, m=dx*dx+dy*dy;if(m<R2*5)lift=Math.max(lift,Math.exp(-m/R2)*hover)}
   const white=lift>.3?1:0, rad=Math.min(g*.5,g*(.08+.38*v+lift*(.1+.16*(1-v)))), key=Math.round(rad*4)+white*1000;
   if(key===was[n])continue;
   was[n]=key;
   x.clearRect(i*g,j*g,g,g);
   x.drawImage(dots[white],px-rad,py-rad,rad*2,rad*2);
  }
 };
}
const seen=new WeakSet();
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target)));
function buildShapes(){
 io.disconnect();
 shapes=$$('[data-star],[data-bolt],[data-blob],[data-beat],[data-dots]').map(s=>{io.observe(s);return{s,f:s.hasAttribute('data-beat')?mkBeat(s):s.hasAttribute('data-dots')?mkDots(s):s.hasAttribute('data-bolt')?mkBolt(s):s.hasAttribute('data-blob')?mkBlob(s):mkStar(s)}});
 mqs=$$('[data-mq]').map(el=>({el,w:1}));
 measure();
 shapes.forEach(o=>o.f(1));
}
/* read layout in one batch, a few times a second, never between writes */
let mqs=[], docH=1;
const topEl=$('.top'), ctaEl=$('.cta');
function measure(){
 shapes.forEach(o=>{if(seen.has(o.s)||!o.s._r)o.s._r=o.s.getBoundingClientRect()});
 mqs.forEach(m=>m.w=m.el.scrollWidth/2||1);
 docH=document.documentElement.scrollHeight-innerHeight;
 topEl.classList.toggle('onlight',ctaEl.getBoundingClientRect().top<40);
}
addEventListener('resize',()=>measure());

/* ---------- smooth scroll ---------- */
let lenis=null;
if(!RM&&window.Lenis){
 lenis=new Lenis({lerp:.085,smoothWheel:true,wheelMultiplier:1});
 lenis.on('scroll',e=>{vel=e.velocity;ST&&ST.update()});
 if(G){G.ticker.add(t=>lenis.raf(t*1000));G.ticker.lagSmoothing(0)}
 else{const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
}
const goTo=(y,imm)=>lenis?lenis.scrollTo(y,{immediate:!!imm,duration:1.6}):scrollTo({top:typeof y=='number'?y:$(y).offsetTop,behavior:imm?'auto':'smooth'});
let lastY=scrollY;

/* main loop */
const bar=$('#bar'), cur=$('#cur'), cpos={x:-100,y:-100};
let mqx=0, mqdir=-1, frame=0, lastT=0;
/* cursor shapes: a layer behind the page, so it only draws on the empty background, never on text or panels.
   moving the mouse brushes on small white cyberpunk marks that drop and fade. they ride with the page when you scroll */
const paint=$('#paint'), pc=paint.getContext('2d'), fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&!RM;
let dpr=1, canPaint=false, tip=null, popOpen=false, penSY=scrollY, travel=0, lastPT=0;
const drops=[];
function sizePaint(){dpr=Math.min(devicePixelRatio||1,2);paint.width=innerWidth*dpr;paint.height=innerHeight*dpr;pc.setTransform(dpr,0,0,dpr,0,0);pc.lineCap='round';pc.lineJoin='round'}
if(fine){sizePaint();addEventListener('resize',sizePaint)}else paint.remove();
/* anything that is text, a panel, a card or a button stops the pen */
const NOPAINT='.tp .pop-card,.hit,.pc,.door,.obox,.ofc,.step,.glass,.mq,.beat canvas,.cta,.top,.tools,.chips,.btn,.pop,.hfoot,a,button,p,li,h3,.ln>span,.w,svg';
/* shapes: simple cyberpunk HUD marks, as brush strokes around 0,0. each stroke is {p:points, w:brush weight} */
const ring=(n,r=1,cx=0,cy=0)=>[...Array(n+1)].map((_,i)=>{const a=i/n*Math.PI*2-Math.PI/2;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
const S=(p,w=1)=>({p,w});
const ticks=(x0,n,step,y0,y1,sl=.07,w=1.4)=>[...Array(n)].map((_,i)=>S([[x0+i*step,y0],[x0+i*step+sl,y1]],w));
const SHAPES=[
 /* node, wire dropping onto a rail, a solid block and a row of slanted ticks */
 ()=>[S(ring(12,.16,-1.55,0)),S([[-1.39,0],[-1,0],[-.62,.5],[1.5,.5]]),S([[-.8,.25],[1.5,.25]]),S([[-.78,0],[-.3,0]],4.2),...ticks(-.1,8,.2,.08,-.1)],
 /* chevrons >>> */
 ()=>[0,1,2].map(i=>S([[-1+i*.6,-.55],[-.6+i*.6,0],[-1+i*.6,.55]],1.6)),
 /* wire with a node and a square pad, bent at a right angle */
 ()=>[S(ring(12,.16,-1.3,-.6)),S([[-1.14,-.6],[.2,-.6],[.8,0],[.8,.6]]),S([[.62,.75],[.98,.75]],4)],
 /* barcode */
 ()=>[[-1,3],[-.75,1],[-.55,1],[-.3,3.4],[0,1],[.2,2.4],[.45,1],[.6,1],[.85,3]].map(([x,w])=>S([[x,-.6],[x,.6]],w)),
 /* corner bracket with a dash and three dots */
 ()=>[S([[-1,.4],[-1,-.6],[.1,-.6]],1.4),S([[.3,-.6],[1,-.6]],1.4),...[0,1,2].map(i=>S([[-.7+i*.25,-.2],[-.66+i*.25,-.2]],3))],
 /* label tag with a cut corner and a slash */
 ()=>[S([[-1.1,-.4],[.8,-.4],[1.1,-.1],[1.1,.4],[-1.1,.4],[-1.1,-.4]]),S([[-.8,.15],[-.55,-.15]],2.4),S([[-.3,0],[.7,0]])],
 /* scope: ring with four short ticks */
 ()=>[S(ring(18,.62)),S([[0,-1],[0,-.72]],2),S([[0,.72],[0,1]],2),S([[-1,0],[-.72,0]],2),S([[.72,0],[1,0]],2)],
 /* dashed arrow */
 ()=>[S([[-1.3,0],[-.9,0]],1.8),S([[-.7,0],[-.3,0]],1.8),S([[-.1,0],[.9,0]],1.8),S([[.55,-.35],[.95,0],[.55,.35]],1.8)],
];
function spawnDrop(x,y){
 const strokes=SHAPES[Math.floor(Math.random()*SHAPES.length)](), s=18+Math.random()*10, segs=[];
 const jit=()=>(Math.random()-.5)*.05; /* a little hand wobble */
 let L=0;
 for(const st of strokes){
  const p=st.p.map(([a,b])=>[a+jit(),b+jit()]);
  let sl=0;const ls=[0];for(let i=1;i<p.length;i++){sl+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);ls.push(sl)}
  for(let i=1;i<p.length;i++){const l=(ls[i]-ls[i-1])*s;segs.push({a:p[i-1],b:p[i],c0:L,c1:L+l,u0:ls[i-1]/(sl||1),u1:ls[i]/(sl||1),w:st.w});L+=l}
 }
 /* each shape gets its own small canvas: new brush steps are added to it as it draws on, then each frame only places that picture */
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 for(const g of segs)for(const q of[g.a,g.b]){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])}
 const pad=10, w=(x1-x0)*s+pad*2, h=(y1-y0)*s+pad*2, cv=document.createElement('canvas');
 cv.width=Math.ceil(w*dpr);cv.height=Math.ceil(h*dpr);
 const cx=cv.getContext('2d');cx.setTransform(dpr,0,0,dpr,0,0);cx.lineCap='round';cx.lineJoin='round';cx.strokeStyle='#fff';
 drops.push({x,y,s,segs,L,dl:-1,cv,cx,w,h,ox:-x0*s+pad,oy:-y0*s+pad,rot:(Math.random()-.5)*.5,vr:(Math.random()-.5)*.03,vx:(Math.random()-.5)*1,vy:0,age:0});
 if(drops.length>40)drops.shift();
}
/* brush weight along a stroke: thin where the brush lands and lifts, full in the middle */
const brushW=(u,w)=>w*1.9*(.3+.7*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,u))),.5));
/* shapes are only ever shown through this soft copy, refreshed while the shape is being brushed on. the shadow of a white shape is a blurred white shape, and it works in every browser */
const BLUR=4, BP=14;
function blurDrop(o){
 const W=Math.ceil(o.cv.width+BP*2*dpr), H=Math.ceil(o.cv.height+BP*2*dpr), far=W+50;
 const b=o.bl||(o.bl=document.createElement('canvas'));
 b.width=W;b.height=H; /* also clears it */
 const x=b.getContext('2d');x.shadowColor='#fff';x.shadowBlur=BLUR*2*dpr;x.shadowOffsetX=far;
 for(let i=0;i<2;i++)x.drawImage(o.cv,BP*dpr-far,BP*dpr); /* twice, so thin strokes stay bright enough */
 o.bw=W/dpr;o.bh=H/dpr;
}
function stepPaint(now){
 const dt=Math.min(3,(now-(lastPT||now))/16.7);lastPT=now;
 const sd=scrollY-penSY;penSY=scrollY;
 if(sd)for(const d of drops)d.y-=sd; /* scroll down and the drawing slides up */
 if(mouse.x>-1e3){
  if(!tip)tip={x:mouse.x,y:mouse.y};
  const px=tip.x, py=tip.y;
  tip.x+=(mouse.x-tip.x)*.45;tip.y+=(mouse.y-tip.y)*.45;
  const d=Math.hypot(tip.x-px,tip.y-py);
  if(canPaint&&!popOpen&&d>.3){
   travel+=d;
   if(travel>60){travel=0;spawnDrop(tip.x+(Math.random()-.5)*24,tip.y+(Math.random()-.5)*24)}
  }
 }
 if(!drops.length){if(pc._dirty){pc.clearRect(0,0,innerWidth,innerHeight);pc._dirty=false}return}
 pc.clearRect(0,0,innerWidth,innerHeight);pc._dirty=true;
 /* the shapes: brushed on in ~0.35s, a short hold, then they drop and fade */
 for(let i=drops.length-1;i>=0;i--){
  const o=drops[i];o.age+=dt*16.7;
  const draw=Math.min(1,o.age/350);
  if(o.age>500){o.vy+=.35*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.rot+=o.vr*dt}
  const fade=o.age>1800?Math.max(0,1-(o.age-1800)/700):1;
  if(fade<=0||o.y>innerHeight+60||o.y<-200){drops.splice(i,1);continue}
  const lim=o.L*draw;
  if(lim>o.dl){
   /* add the brush steps between what was drawn last frame and now; split each segment in ~4px steps so the weight swells and tapers */
   const cx=o.cx, P=([x,y])=>[o.ox+x*o.s,o.oy+y*o.s];
   for(const g of o.segs){
    if(g.c0>=lim)break;
    if(g.c1<=o.dl)continue;
    const A=P(g.a), B=P(g.b), n=Math.max(1,Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/4)), nx=-(B[1]-A[1]), ny=B[0]-A[0], nl=Math.hypot(nx,ny)||1;
    for(let k=0;k<n;k++){
     const t0=k/n, t1=(k+1)/n, e=g.c0+(g.c1-g.c0)*t1;
     if(e<=o.dl)continue;
     if(e>lim&&draw<1)break;
     const u=g.u0+(g.u1-g.u0)*(t0+t1)/2, w=brushW(u,g.w);
     const x0=A[0]+(B[0]-A[0])*t0, y0=A[1]+(B[1]-A[1])*t0, x1=A[0]+(B[0]-A[0])*t1, y1=A[1]+(B[1]-A[1])*t1;
     cx.globalAlpha=1;cx.lineWidth=w;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke();
     /* dry bristle streaks along the edges */
     const ox=nx/nl*w*.55, oy=ny/nl*w*.55;
     cx.globalAlpha=.35;cx.lineWidth=Math.max(.6,w*.22);
     cx.beginPath();cx.moveTo(x0+ox,y0+oy);cx.lineTo(x1+ox,y1+oy);cx.moveTo(x0-ox*.9,y0-oy*.9);cx.lineTo(x1-ox*.9,y1-oy*.9);cx.stroke();
    }
   }
   o.dl=draw<1?lim:Infinity;
   blurDrop(o);
  }
  const c=Math.cos(o.rot), sn=Math.sin(o.rot);
  pc.setTransform(dpr*c,dpr*sn,-dpr*sn,dpr*c,dpr*o.x,dpr*o.y);
  if(o.bl){pc.globalAlpha=fade;pc.drawImage(o.bl,-o.ox-BP,-o.oy-BP,o.bw,o.bh)}
 }
 pc.setTransform(dpr,0,0,dpr,0,0);
 pc.globalAlpha=1;
}
if(fine){
 addEventListener('pointermove',e=>{const t=e.target;canPaint=!!(t&&t.closest)&&!t.closest(NOPAINT)});
 document.addEventListener('pointerleave',()=>{canPaint=false});
}

function loop(now){
 const t=now/1000, dt=Math.min(3,(now-(lastT||now))/16.7);lastT=now;
 if(++frame%10===0)measure();
 if(!lenis){vel=(scrollY-lastY);lastY=scrollY}
 if(!RM)shapes.forEach(o=>{if(seen.has(o.s))o.f(t)});
 bar.style.transform=`scaleX(${docH>0?Math.min(1,scrollY/docH):0})`;
 if(Math.abs(vel)>.5)mqdir=vel>0?-1:1;
 mqx+=mqdir*(.6+Math.min(Math.abs(vel)*.25,9))*dt;
 const sk=Math.max(-12,Math.min(12,-vel*.35)).toFixed(2);
 mqs.forEach((m,i)=>{const w=m.w;const x=((mqx*(i%2?-1:1))%w+w)%w-w;m.el.style.transform=`translate3d(${x.toFixed(1)}px,0,0) skewX(${sk}deg)`});
 if(!lenis)vel*=.9;
 if(fine)stepPaint(now);
 cpos.x+=(mouse.x-cpos.x)*.2;cpos.y+=(mouse.y-cpos.y)*.2;cur.style.transform=`translate3d(${cpos.x}px,${cpos.y}px,0)`;
 requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});
document.addEventListener('pointerover',e=>{const a=e.target.closest('[data-c]');cur.classList.toggle('big',!!a);cur.classList.toggle('act',!!a&&a.tagName==='CANVAS');cur.firstChild.textContent=a?a.dataset.c:''});

/* ---------- scroll animations ---------- */
let ctx=null;
function splitWords(el){
 if(!el||el.dataset.split==='done')return;
 el.dataset.split='done';
 const parts=[];let sp=true;
 el.childNodes.forEach(n=>{
  if(n.nodeType===3){const tx=n.textContent;tx.split(/\s+/).filter(Boolean).forEach(w=>parts.push({t:w}));if(tx.trim())sp=/\s$/.test(tx);else if(tx)sp=true}
  else if(n.nodeName==='BR'){parts.push({br:1});sp=true}
  else{if(parts.length&&!parts[parts.length-1].br&&!sp)parts[parts.length-1].after=n.cloneNode(true);else parts.push({n:n.cloneNode(true)});sp=false}
 });
 el.textContent='';
 parts.forEach((p,i)=>{
  if(p.br){el.appendChild(document.createElement('br'));return}
  if(i&&!parts[i-1].br)el.appendChild(document.createTextNode(' '));
  const o=document.createElement('span');o.className='wo';
  const w=document.createElement('span');w.className='w';
  if(p.t)w.textContent=p.t;else w.appendChild(p.n);
  if(p.after)w.appendChild(p.after);
  o.appendChild(w);el.appendChild(o);
 });
}
function animate(){
 if(!G||!ST||RM)return;
 ctx=G.context(()=>{
  $$('#app [data-split]').forEach(h=>{splitWords(h);G.from($$('.w',h),{yPercent:110,rotate:6,duration:1.1,ease:'expo.out',stagger:.06,scrollTrigger:{trigger:h,start:'top 88%'}})});
  $$('[data-rv]').forEach(el=>G.from(el,{y:60,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 92%'}}));
  $$('[data-par]').forEach(el=>G.fromTo(el,{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:el.parentNode,scrub:true}}));
  $$('.mq').forEach(m=>G.from(m,{scaleY:.4,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:m,start:'top 95%'}}));
  const ht=$('#ht');
  if(ht){
   const lines=$$('.ln>span',ht);
   G.from(lines,{yPercent:115,duration:1.3,ease:'expo.out',stagger:.09,delay:.15});
   G.from('.hstar',{scale:0,rotate:-140,duration:1.6,ease:'expo.out',delay:.3});
   G.from('.hcard',{y:40,opacity:0,duration:1.2,ease:'expo.out',delay:.9});
   const tl=G.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
   lines.forEach((l,i)=>tl.to(l,{xPercent:(i<2?-1:1)*(18+i*4),ease:'none'},0));
   tl.to('.hstar',{scale:2.4,rotate:160,yPercent:90,opacity:.15,ease:'none'},0).to('.hfoot',{y:-60,opacity:0,ease:'none'},0);
  }
  $$('.ph h1').forEach(h=>G.to(h,{yPercent:30,opacity:.2,ease:'none',scrollTrigger:{trigger:h.parentNode,start:'top top',end:'bottom top',scrub:true}}));
  $$('.ph .blob').forEach(b=>G.to(b,{scale:1.8,yPercent:60,ease:'none',scrollTrigger:{trigger:b.parentNode,start:'top top',end:'bottom top',scrub:true}}));
  $$('.door').forEach((d,i)=>G.from(d,{y:120,rotate:i?4:-4,opacity:0,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:d,start:'top 92%'}}));
  $$('.hz').forEach(hz=>{
   const mm=G.matchMedia();
   mm.add('(min-width:761px)',()=>{
    const tr=$('.hz-t',hz), dist=()=>Math.max(1,tr.scrollWidth-hz.clientWidth);
    /* measure the real media once it loads, in case a file's shape differs from the data */
    const fit=(el,w,h)=>{if(w&&h){el.closest('.pc').style.setProperty('--ar',(w/h).toFixed(4));ST.refresh()}};
    $$('video.th',tr).forEach(v=>v.readyState>=1?fit(v,v.videoWidth,v.videoHeight):v.addEventListener('loadedmetadata',()=>fit(v,v.videoWidth,v.videoHeight),{once:true}));
    $$('img.th,img.dimg',tr).forEach(i=>i.complete?fit(i,i.naturalWidth,i.naturalHeight):i.addEventListener('load',()=>fit(i,i.naturalWidth,i.naturalHeight),{once:true}));
    G.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:hz,start:'center center',end:()=>'+='+dist(),pin:true,scrub:1,invalidateOnRefresh:true}});
    $$('.pc',tr).forEach((c,i)=>G.from(c,{rotate:i%2?5:-5,y:i%2?40:-40,ease:'none',scrollTrigger:{trigger:hz,start:'top bottom',end:'center center',scrub:true}}));
   });
  });
  const say=$('#say');
  if(say){
   say.innerHTML=say.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');
   G.fromTo($$('.w',say),{opacity:.14},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:say,start:'top 80%',end:'bottom 45%',scrub:true}});
  }
  $$('.tools span').forEach((s,i)=>G.from(s,{y:80,rotate:i%2?12:-12,opacity:0,duration:1,ease:'back.out(1.6)',delay:i*.05,scrollTrigger:{trigger:'.tools',start:'top 90%'}}));
  const rail=$('.rail i');
  if(rail){
   const at={trigger:'.steps',start:'top 65%',end:'bottom 65%',scrub:true};
   G.fromTo(rail,{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:at});
   $$('.stp').forEach(s=>{
    ST.create({trigger:s,start:'top 62%',onEnter:()=>s.classList.add('on'),onLeaveBack:()=>s.classList.remove('on')});
    G.from($('.step',s),{x:70,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:s,start:'top 88%'}});
   });
  }
 },'#app');
}
/* footer, outside the page swap */
if(G&&ST&&!RM){
 const h=$('.cta h2');splitWords(h);
 G.from($$('.w',h),{yPercent:110,rotate:6,duration:1.2,ease:'expo.out',stagger:.08,scrollTrigger:{trigger:h,start:'top 90%'}});
 G.to('#ring',{rotate:360,ease:'none',scrollTrigger:{trigger:'.cta',start:'top bottom',end:'bottom bottom',scrub:true}});
 G.from('.cta',{y:120,scrollTrigger:{trigger:'.cta',start:'top bottom',end:'top 40%',scrub:true}});
}

/* ---------- router with wipe ---------- */
const wl=[$('#wipe .wl1'),$('#wipe .wl2')], wname=$('#wipe .wname'), app=$('#app');
const NAMES={home:'Home',video:'Video',design:'Design',about:'About'};
/* two liquid layers, white then black. a = top edge, b = bottom edge (0 to 100), ba / bb = how far the middle of each edge bulges */
const WL=[{a:100,b:100,ba:0,bb:0},{a:100,b:100,ba:0,bb:0}];
function drawWipe(){
 const s=Math.sin(performance.now()/180)*.45;
 WL.forEach((l,i)=>{
  const f=v=>v.toFixed(2);
  wl[i].setAttribute('d',`M0,${f(l.a)} C30,${f(l.a-l.ba*(1+s))} 70,${f(l.a-l.ba*(1-s))} 100,${f(l.a)} L100,${f(l.b)} C70,${f(l.b-l.bb*(1+s))} 30,${f(l.b-l.bb*(1-s))} 0,${f(l.b)} Z`);
 });
}
/* drawn inside the black liquid: running film strips for Video, printing dots for Design, cartoon bolts for About, drifting shapes for Home */
const fx=$('#fx'), fc=fx.getContext('2d');
let fxD=1;
const clamp01=v=>Math.min(1,Math.max(0,v)), easeOut=v=>1-Math.pow(1-clamp01(v),3), backOut=v=>{v=clamp01(v)-1;return 1+2.9*v*v*v+1.9*v*v};
const FX_BOLT=new Path2D(BOLT), FX_STAR=new Path2D(), FX_PLAY=new Path2D('M-26,-34 L36,0 L-26,34 Z');
for(let j=0;j<16;j++){const an=j*Math.PI/8, r=j%2?44:100;FX_STAR.lineTo(Math.cos(an)*r,Math.sin(an)*r)}
FX_STAR.closePath();
/* bolts on About: x, y, height (parts of the screen), lean, start time */
const FXB={wide:[[.09,.5,.92,.12,.34],[.91,.5,.92,-.16,.46],[.39,.14,.27,-.3,.62],[.63,.87,.27,.3,.7]],tall:[[.27,.2,.42,.12,.34],[.73,.8,.42,-.14,.46],[.8,.15,.19,.3,.62],[.19,.86,.19,-.3,.7]]};
function drawFx(name,t){
 const W=fx.width/fxD,H=fx.height/fxD,l=WL[1],c=fc;
 c.setTransform(fxD,0,0,fxD,0,0);
 c.clearRect(0,0,W,H);
 const a=l.a/100*H,b=l.b/100*H,ba=l.ba/100*H,bb=l.bb/100*H;
 if(b-a<2)return;
 c.save();
 c.beginPath();c.moveTo(0,a);c.bezierCurveTo(W*.3,a-ba,W*.7,a-ba,W,a);c.lineTo(W,b);c.bezierCurveTo(W*.7,b-bb,W*.3,b-bb,0,b);c.closePath();c.clip();
 const red='#ef1d36', blue='#2f5bff', paper='#f2f1ec', out=clamp01((t-1.35)/.6);
 if(name==='video'){
  /* two film strips run past each other, with a camera frame and a running timecode around the name */
  const h=Math.min(H*.2,W*.3), hole=h*.1, fr=h*.66, fw=fr*1.5, step=fw+h*.09, run=easeOut((t-.2)/1.7)*step*5+t*step*.5;
  [[.16,-1,-.05],[.84,1,-.05]].forEach(([y,dir,tilt],n)=>{
   c.save();c.translate(W/2,H*y);c.rotate(tilt);
   const L=W*.62+step;
   c.fillStyle='#1d1d1f';c.fillRect(-L,-h/2,L*2,h);
   c.fillStyle=paper;c.beginPath();
   const hs=hole*2.1, ho=((run*dir)%hs+hs)%hs;
   for(let x=-L+ho;x<L;x+=hs){c.roundRect(x,-h/2+hole*.35,hole,hole*.8,hole*.2);c.roundRect(x,h/2-hole*1.15,hole,hole*.8,hole*.2)}
   c.fill();
   const first=Math.floor((-L-run*dir)/step);
   for(let i=first;i*step+run*dir<L;i++){
    const x=i*step+run*dir, kind=((i+n*2)%5+5)%5;
    c.save();c.beginPath();c.roundRect(x,-fr/2,fw,fr,fr*.09);c.fillStyle=[red,'#333337',paper,'#4a0d16','#333337'][kind];c.fill();c.clip();
    c.translate(x+fw/2,0);
    if(kind===0){c.scale(fr/130,fr/130);c.fillStyle=paper;c.strokeStyle=paper;c.lineWidth=10;c.lineJoin='round';c.fill(FX_PLAY);c.stroke(FX_PLAY)}
    else if(kind===1){c.fillStyle=red;c.beginPath();for(let b=-5;b<=5;b++){const v=fr*(.12+.5*Math.abs(Math.sin(b*1.3+t*7))*(1-Math.abs(b)/8));c.roundRect(b*fw*.075-fw*.02,-v/2,fw*.04,v,fw*.02)}c.fill()}
    else if(kind===2){c.rotate(t*1.2);c.scale(fr/260,fr/260);c.fillStyle=red;c.fill(FX_STAR)}
    else if(kind===3){c.fillStyle=red;c.beginPath();c.arc(fw*.14,-fr*.06,fr*.2,0,6.2832);c.fill();c.fillStyle='#0a0a0a';c.beginPath();c.moveTo(-fw/2,fr/2);c.lineTo(-fw*.14,-fr*.12);c.lineTo(fw*.12,fr*.2);c.lineTo(fw*.26,fr*.04);c.lineTo(fw/2,fr/2);c.fill()}
    else{c.strokeStyle=paper;c.lineWidth=fr*.035;c.beginPath();c.arc(0,0,fr*.3,0,6.2832);c.moveTo(-fw/2,0);c.lineTo(fw/2,0);c.moveTo(0,-fr/2);c.lineTo(0,fr/2);c.stroke();c.fillStyle=red;c.beginPath();c.moveTo(0,0);c.arc(0,0,fr*.3,-1.5708,-1.5708+(t*4.2)%6.2832);c.fill()}
    c.restore();
   }
   c.restore();
  });
  const q=easeOut((t-.5)/.6);
  if(q>0){
   const w=Math.min(W*.44,H*.8)*(1.12-.12*q), v=H*.15*(1.12-.12*q), m=Math.min(26,W*.05);
   c.save();c.translate(W/2,H/2);c.globalAlpha=q*(1-out);c.strokeStyle=paper;c.lineWidth=2;c.beginPath();
   for(const a of [-1,1])for(const b of [-1,1]){c.moveTo(a*(w-m),b*v);c.lineTo(a*w,b*v);c.lineTo(a*w,b*(v-m))}
   c.stroke();
   const two=z=>String(Math.floor(z)).padStart(2,'0');
   c.font='600 '+(W<700?12:15)+'px "Inter Tight",sans-serif';c.textBaseline='middle';c.fillStyle=red;c.beginPath();c.arc(-w+m*.7,-v+m*.75,4.5,0,6.2832);c.fill();
   c.fillStyle=paper;c.fillText('REC',-w+m*.7+11,-v+m*.75+1);c.textAlign='right';c.fillText('00:00:'+two(t)+':'+two(t%1*24),w-m*.5,v-m*.7);
   c.restore();
  }
 }else if(name==='design'){
  const g=Math.max(26,W/46), R=Math.hypot(W,H)/2, f=(t-.35)*R*1.5;c.fillStyle=blue;c.beginPath();
  for(let y=g/2;y<H+g;y+=g)for(let x=g/2;x<W+g;x+=g){
   const q=Math.hypot(x-W/2,y-H/2), z=f-q;if(z<0)continue;
   const r=g*(.58*Math.exp(-z*z/(R*R*.03))+.3*Math.pow(q/R,1.6)*(1-out*.4));
   if(r>.6){c.moveTo(x+r,y);c.arc(x,y,r,0,6.2832)}
  }
  c.fill();
 }else if(name==='about'){
  /* big sticker bolts that drop in, squash, and wobble like a hand-drawn cartoon */
  c.lineJoin=c.lineCap='round';
  const tick=Math.floor(t*9);
  (W>H?FXB.wide:FXB.tall).forEach(([x,y,size,lean,at],i)=>{
   const p=(t-at)/.42;if(p<=0)return;
   const z=size*(W>H?Math.min(H,W*.6):H)/202, land=backOut(p), hit=Math.max(0,1-Math.abs(p-1)/.5);
   c.save();c.translate(x*W,y*H-(1-land)*H*.9);c.rotate(lean+(tick+i)%2*.05-.025);
   c.scale(z*(i%2?-1:1)*(1+hit*.1),z*(1-hit*.1));
   c.strokeStyle=paper;c.lineWidth=26;c.stroke(FX_BOLT);
   c.strokeStyle='#0a0a0a';c.lineWidth=12;c.stroke(FX_BOLT);
   c.fillStyle='#1b36c4';c.fill(FX_BOLT);
   c.save();c.clip(FX_BOLT);c.translate(-9,-5);c.fillStyle=blue;c.fill(FX_BOLT);c.restore();
   c.strokeStyle='#b9c9ff';c.lineWidth=6;c.beginPath();c.moveTo(-7,-84);c.lineTo(-33,-24);c.moveTo(-36,-10);c.lineTo(-38,-5);c.stroke();
   c.restore();
   /* little pop lines around the bolt when it lands */
   const g=(p-.75)/1.1;
   if(g>0&&g<1){
    const R=z*73;c.save();c.translate(x*W,y*H);c.strokeStyle=paper;c.lineWidth=Math.max(3,z*2.2)*(1-g);c.beginPath();
    for(let j=0;j<10;j++){const an=j*.6283+i, r1=R*(.8+.5*easeOut(g)), r2=R*(.98+.5*easeOut(g));c.moveTo(Math.cos(an)*r1,Math.sin(an)*r1);c.lineTo(Math.cos(an)*r2,Math.sin(an)*r2)}
    c.stroke();c.restore();
   }
  });
 }else{
  /* a calm handful of the site's own shapes, floating out from the name and turning slowly */
  const n=W>H?14:12, u=Math.min(W,H);c.lineJoin='round';
  for(let i=0;i<n;i++){
   const p=easeOut((t-.4-i%5*.05)/1.5);if(p<=0)continue;
   const an=i/n*6.2832+.3, far=i%2?1:.8, sz=u*[.05,.026,.04,.032][i%4]*p/100;
   c.save();
   c.translate(W/2+Math.cos(an)*W*.43*far*(.45+.55*p),H/2+Math.sin(an)*H*.4*far*(.45+.55*p)+Math.sin(t*1.6+i)*u*.008);
   c.rotate((i%2?1:-1)*(.25+t*.28));c.scale(sz,sz);c.globalAlpha=Math.min(1,p*1.6);
   c.fillStyle=c.strokeStyle=[red,paper,blue,red,paper][i%5];
   if(i%4===0){c.lineWidth=16;c.fill(FX_STAR);c.stroke(FX_STAR)}
   else if(i%4===1){c.beginPath();c.arc(0,0,80,0,6.2832);c.fill()}
   else if(i%4===2){c.lineWidth=14;c.fill(FX_BOLT);c.stroke(FX_BOLT)}
   else{c.lineWidth=34;c.beginPath();c.arc(0,0,80,0,6.2832);c.stroke()}
   c.restore();
  }
 }
 c.restore();
}
const resetWipe=()=>{fc.setTransform(1,0,0,1,0,0);fc.clearRect(0,0,fx.width,fx.height);fx.hidden=true;WL.forEach(l=>Object.assign(l,{a:100,b:100,ba:0,bb:0}));drawWipe();wname.textContent=''};
if(G)resetWipe();
let route=null, busy=false;
function show(name){
 if(ctx){ctx.revert();ctx=null}
 ST&&ST.getAll().filter(s=>s.trigger&&$('#app').contains(s.trigger)).forEach(s=>s.kill());
 $('#app').innerHTML=P[name]();
 route=name;
 setAcc(name);
 $$('.nav a[data-r]').forEach(a=>a.classList.toggle('on',a.dataset.r===name));
 document.title=name==='home'?'Vladislav Starling Portfolio':`${name[0].toUpperCase()+name.slice(1)} · Vladislav Starling`;
 goTo(0,true);
 buildShapes();animate();
 ST&&ST.refresh();
}
const ACC={home:'var(--red)',video:'var(--red)',design:'var(--blue)',about:'var(--blue)'};
const setAcc=n=>document.documentElement.style.setProperty('--acc',ACC[n]||ACC.home);
function nav(){
 let n=location.hash.slice(1);
 if(n==='talk'){if(!route)show('home');goTo('#talk');return}
 if(!P[n])n='home';
 if(n===route){goTo(0);return}
 if(!route||!G||RM){show(n);return}
 if(busy)return;busy=true;
 setAcc(n);
 wname.innerHTML=[...NAMES[n]].map(c=>`<span>${c}</span>`).join('');
 fxD=Math.min(devicePixelRatio||1,1.5);fx.width=Math.round(innerWidth*fxD);fx.height=Math.round(innerHeight*fxD);fx.hidden=false;
 const done=()=>{tl.kill();G.killTweensOf([...WL,wname]);resetWipe();G.set(app,{clearProps:'transform,opacity'});busy=false;clearTimeout(safe);const want=location.hash.slice(1);if(P[want]&&want!==route)nav()};
 const safe=setTimeout(()=>{if(route!==n)show(n);done()},4500);
 const E='power3.inOut', tl=G.timeline({onUpdate:()=>{drawWipe();drawFx(n,tl.time())},onComplete:done});
 /* move one edge of a layer, while its middle swells and settles like liquid */
 const flow=(l,edge,k,v,at,d)=>{tl.to(l,{[edge]:0,duration:d,ease:E},at);tl.to(l,{keyframes:{[k]:[0,v,0],easeEach:'sine.inOut'},duration:d,ease:'none'},at)};
 tl.to(app,{y:-40,opacity:.3,duration:.6,ease:'power3.in'},0);
 flow(WL[0],'a','ba',24,0,.8);
 flow(WL[1],'a','ba',30,.14,.8);
 G.set(wname,{yPercent:0});
 tl.from(wname.children,{yPercent:120,rotate:14,duration:.7,ease:'expo.out',stagger:.04},.56)
  .add(()=>{G.set(app,{clearProps:'transform,opacity'});try{show(n)}catch(err){console.error(err)}},.98)
  .to(wname.children,{yPercent:-120,rotate:-10,duration:.42,ease:'power3.in',stagger:.025},1.28);
 flow(WL[1],'b','bb',-28,1.42,.85);
 flow(WL[0],'b','bb',-22,1.56,.85);
 tl.add(()=>{const f=app.firstElementChild;if(f)G.from(f,{y:70,opacity:0,duration:1,ease:'expo.out',clearProps:'transform,opacity'})},1.8);
}
/* real video cards play silently while hovered */
let hovV=null;
addEventListener('pointerover',e=>{const c=e.target.closest&&e.target.closest('.pc'), v=c&&c.querySelector('video.th');if(v===hovV)return;if(hovV){hovV.pause()}hovV=v;if(v)v.play().catch(()=>{})});
/* ---------- project pop-up ---------- */
/* the backdrop blur is tweened step by step, so it grows with the zoom instead of snapping in at the end */
const setBg=(el,k)=>{const f="blur("+(16*k).toFixed(2)+"px)";el.style.backdropFilter=f;el.style.webkitBackdropFilter=f;el.style.opacity=k};
const bgIn=(el,d)=>{const o={k:0};setBg(el,0);G.to(o,{k:1,duration:d,ease:'expo.out',onUpdate:()=>setBg(el,o.k)})};
const bgOut=(el,d,v)=>{const o={k:1};G.to(o,{k:0,duration:d,ease:'power2.in',onUpdate:()=>setBg(el,o.k),...v})};
/* text rising into a pop-up: always ends fully visible, even when it restarts halfway through (quick Next clicks) */
const riseIn=(els,o)=>{G.killTweensOf(els);G.fromTo(els,{y:30,opacity:0},{y:0,opacity:1,duration:.7,ease:'expo.out',stagger:.05,clearProps:'transform,opacity',...o})};
const pop=$('#pop'), popCard=$('.pop-card',pop), popM=$('#popM'), popK=$('#popK'), popT=$('#popT'), popD=$('#popD'), popB=$('#popB'), popF=$('#popF');
let popKey=null, popBack=null;
function fillPop(key){
 popKey=key;
 const vid=key[0]==='v', list=vid?VIDEO:DESIGN, i=+key.slice(1), p=list[i];
 popK.textContent=`${vid?'Video':'Design'} · ${i+1} / ${list.length}`;
 popT.textContent=p.t;popD.textContent=p.d;popB.textContent=p.x;$('.pop-nav',pop).hidden=list.length<2;
 popF.innerHTML=`<dt>Role</dt><dd>${vid?'Edit, colour and sound':'Design and art direction'}</dd><dt>Tools</dt><dd class="tl">${p.tools.split(', ').map(t=>TOOL[t]?`<span role="button" tabindex="0" data-tool="${t}" aria-haspopup="dialog">${ico(t)}${t}</span>`:`<span>${t}</span>`).join('')}</dd><dt>${vid?'Length':'Year'}</dt><dd>${vid?p.len:'2026'}</dd>`+(p.tt?`<dt>Watch</dt><dd><a href="${p.tt}" target="_blank" rel="noopener">On TikTok ↗</a></dd>`:'')+(p.yt?`<dt>Watch</dt><dd><a href="https://youtu.be/${p.yt}" target="_blank" rel="noopener">On YouTube ↗</a></dd>`:'')+(p.img?`<dt>View</dt><dd><a href="${p.pdf||p.img}" target="_blank" rel="noopener">${p.pdf?'Full PDF':'Full size'} ↗</a></dd>`:'');
 if(vid&&p.src){
  popM.innerHTML=`<div class="pv"><video class="pv-v" src="${p.src}" controls autoplay playsinline></video></div>`;
 }else if(vid){
  popM.innerHTML=`<div class="pv"><iframe class="pv-v" src="https://www.youtube-nocookie.com/embed/${p.yt}?autoplay=1&rel=0" title="${p.t}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
 }else{
  popM.innerHTML=`<div class="pd" style="background:${p.bg}"><img class="pd-img" src="${p.img}" alt="${p.t}"></div>`;
 }
 if(G&&!RM){G.from(popM.firstChild,{scale:1.08,opacity:0,duration:.8,ease:'expo.out'});riseIn($$('.pop-info>*',pop))}
}
function openPop(key,from){
 popBack=from;popOpen=true;
 pop.hidden=false;document.documentElement.classList.add('popped');
 if(lenis)lenis.stop();
 fillPop(key);
 $('.pop-x',pop).focus({preventScroll:true});
 if(G&&!RM){
  const r=from&&from.getBoundingClientRect(), x=r?r.left+r.width/2:innerWidth/2, y=r?r.top+r.height/2:innerHeight/2;
  bgIn(pop.querySelector(".pop-bg"),.8);
  const cr=popCard.getBoundingClientRect();
  G.fromTo(popCard,{x:x-(cr.left+cr.width/2),y:y-(cr.top+cr.height/2),scale:.25,opacity:0},{x:0,y:0,scale:1,opacity:1,duration:.8,ease:'expo.out',clearProps:'transform'});
 }
}
function closePop(){
 if(pop.hidden)return;
 const end=()=>{pop.hidden=true;popOpen=false;popM.innerHTML='';document.documentElement.classList.remove('popped');if(lenis)lenis.start();if(popBack)popBack.focus({preventScroll:true})};
 if(G&&!RM){G.to(popCard,{scale:.85,opacity:0,duration:.35,ease:'power3.in'});bgOut(pop.querySelector(".pop-bg"),.4,{onComplete:()=>{G.set(popCard,{clearProps:'opacity,transform'});end()}})}else end();
}
pop.addEventListener('click',e=>{
 if(e.target.closest('[data-close]'))closePop();
 const st=e.target.closest('[data-step]');
 if(st){const list=popKey[0]==='v'?VIDEO:DESIGN;fillPop(popKey[0]+((+popKey.slice(1)+ +st.dataset.step+list.length)%list.length))}
});
addEventListener('keydown',e=>{
 if(pop.hidden||!tp.hidden)return;
 if(e.key==='Escape')closePop();
 else if(e.key==='ArrowRight'||e.key==='ArrowLeft')$(`.pop-nav [data-step="${e.key==='ArrowRight'?1:-1}"]`).click();
 else if(e.key==='Tab'){const f=$$('button',pop);if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}
});
/* ---------- start a project: a short form that opens a ready-to-send email ---------- */
const ask=$('#ask'), askF=$('#askF'), MAIL='vladev12@yahoo.com';
let askBack=null;
function openAsk(from){
 askBack=from;popOpen=true;ask.hidden=false;document.documentElement.classList.add('popped');
 if(lenis)lenis.stop();
 $('#askC').textContent='';
 askF.elements.n.focus({preventScroll:true});
 if(G&&!RM){
  bgIn($('.pop-bg',ask),.8);
  G.fromTo($('.pop-card',ask),{scale:.6,opacity:0},{scale:1,opacity:1,duration:.8,ease:'expo.out',clearProps:'transform'});
  riseIn($$('.pop-card>*',ask),{stagger:.04,delay:.1});
 }
}
function closeAsk(){
 if(ask.hidden)return;
 const end=()=>{ask.hidden=true;popOpen=false;document.documentElement.classList.remove('popped');if(lenis)lenis.start();if(askBack)askBack.focus({preventScroll:true})};
 if(G&&!RM){G.to($('.pop-card',ask),{scale:.85,opacity:0,duration:.35,ease:'power3.in'});bgOut($('.pop-bg',ask),.4,{onComplete:()=>{G.set($('.pop-card',ask),{clearProps:'opacity,transform'});end()}})}else end();
}
ask.addEventListener('click',e=>{
 if(e.target.closest('[data-close]')){closeAsk();return}
 const cp=e.target.closest('[data-copy]');
 if(cp){
  const ok=()=>{$('#askC').textContent='Copied!'};
  if(navigator.clipboard)navigator.clipboard.writeText(MAIL).then(ok,()=>{$('#askC').textContent='Select and copy it'});else $('#askC').textContent='Select and copy it';
  return;
 }
 const v=e.target.closest('[data-via]');if(!v)return;
 const f=askF.elements, name=f.n.value.trim(), kind=f.k.value, msg=f.m.value.trim();
 const su=`${kind} project${name?' from '+name:''}`;
 const body=`Hi Vlad,\n\n${msg||'I have a project in mind and would love to work with you.'}\n\nWhat I need: ${kind}\n\n${name||''}`.trim();
 const q=encodeURIComponent, url={
  gmail:`https://mail.google.com/mail/?view=cm&fs=1&to=${q(MAIL)}&su=${q(su)}&body=${q(body)}`,
  outlook:`https://outlook.live.com/mail/0/deeplink/compose?to=${q(MAIL)}&subject=${q(su)}&body=${q(body)}`,
  yahoo:`https://compose.mail.yahoo.com/?to=${q(MAIL)}&subject=${q(su)}&body=${q(body)}`,
  app:`mailto:${MAIL}?subject=${q(su)}&body=${q(body)}`
 }[v.dataset.via];
 if(v.dataset.via==='app')location.href=url;else window.open(url,'_blank','noopener');
});
askF.addEventListener('submit',e=>e.preventDefault());
addEventListener('keydown',e=>{if(!ask.hidden&&e.key==='Escape')closeAsk()});
document.addEventListener('click',e=>{const a=e.target.closest('[data-ask]');if(a){e.preventDefault();openAsk(a)}});
/* ---------- tool info pop-up ---------- */
const tp=$('#tool');
let tpBack=null;
function openTool(name,from){
 const d=TOOL[name];if(!d)return;
 tpBack=from;popOpen=true;tp.hidden=false;document.documentElement.classList.add('popped');
 if(lenis)lenis.stop();
 $('.tp-logo',tp).src='media/logos/'+LOGO[name];$('.tp-logo',tp).classList.toggle('sq',name==='Blurrr');
 $('#toolT').textContent=name;$('.tp-k',tp).textContent=d.k;$('.tp-w',tp).textContent=d.w;$('.tp-u span',tp).textContent=d.u;
 const a=$('.tp-a',tp);a.href=d.a;a.textContent=(name==='Blurrr'?'App Store':'Official site')+' ↗';
 $('.pop-x',tp).focus({preventScroll:true});
 if(G&&!RM){
  const r=from&&from.getBoundingClientRect(), card=$('.pop-card',tp), cr=card.getBoundingClientRect();
  bgIn($('.pop-bg',tp),.8);
  G.fromTo(card,{x:r?r.left+r.width/2-(cr.left+cr.width/2):0,y:r?r.top+r.height/2-(cr.top+cr.height/2):0,scale:.3,opacity:0},{x:0,y:0,scale:1,opacity:1,duration:.75,ease:'expo.out',clearProps:'transform'});
  riseIn($$('.pop-card>*:not(.pop-x)',tp),{duration:.6,stagger:.04,delay:.12});
 }
}
function closeTool(){
 if(tp.hidden)return;
 const card=$('.pop-card',tp), end=()=>{tp.hidden=true;if(pop.hidden){popOpen=false;document.documentElement.classList.remove('popped');if(lenis)lenis.start()}if(tpBack)tpBack.focus({preventScroll:true})};
 if(G&&!RM){G.to(card,{scale:.85,opacity:0,duration:.3,ease:'power3.in'});bgOut($('.pop-bg',tp),.35,{onComplete:()=>{G.set(card,{clearProps:'opacity,transform'});end()}})}else end();
}
tp.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeTool()});
addEventListener('keydown',e=>{
 if(tp.hidden)return;
 if(e.key==='Escape')closeTool();
 else if(e.key==='Tab'){e.preventDefault();const x=$('.pop-x',tp);(document.activeElement===x?$('.tp-a',tp):x).focus()}
});
document.addEventListener('click',e=>{const t=e.target.closest('[data-tool]');if(t)openTool(t.dataset.tool,t)});
document.addEventListener('keydown',e=>{const t=e.target.closest&&e.target.closest('[data-tool]');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openTool(t.dataset.tool,t)}});
addEventListener('hashchange',nav);
document.addEventListener('click',e=>{
 const pk=e.target.closest('.pc[data-pop]');if(pk){e.preventDefault();openPop(pk.dataset.pop,pk);return}
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 const h=a.getAttribute('href');
 if(h==='#talk'){e.preventDefault();goTo('#talk');return}
 if(h===location.hash||(h==='#home'&&!location.hash&&route==='home')){e.preventDefault();if(!a.classList.contains('pc'))goTo(0)}
});
$('#totop').addEventListener('click',()=>goTo(0));
addEventListener('resize',()=>ST&&ST.refresh());
nav();
}
