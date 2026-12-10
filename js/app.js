{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const G=window.gsap, ST=window.ScrollTrigger;
if(G&&ST)G.registerPlugin(ST);

/* ---------- data: real projects first, then samples (sm:1) ---------- */
const VIDEO=[
 {t:'Neon Stage',d:'Anime music edit · Edit, effects',len:'0:15',k:2,c:['#ff2bd6','#1a0a3a','#2f5bff'],src:'media/neon-stage.mp4',tt:'https://www.tiktok.com/@l99l_killua_l99l/video/7521517859420376376',at:5,ar:720/900,x:"A short, high-energy edit: a neon concert stage, light flares, and a zoom-blur drop that hits on the beat.",tools:"Blurrr"},
 {t:'Tower Cranes',d:'YouTube explainer · Edit',len:'6:15',k:0,c:['#ffd23f','#2a2a2a','#0a0a0a'],yt:'1fGEgGhMdV4',x:"How Do Tower Cranes Appear Out of Nowhere?! A six-minute YouTube explainer for the SpotOn. channel about how tower cranes go up on a building site.",tools:"Blurrr"},
 {t:'Night Shift',sm:1,d:'Short documentary · Edit, colour grade',len:'12:04',k:0,c:['#1b2a6b','#ef1d36','#0a0a0a'],x:"A night with the people who keep a city running. I cut 40 hours of footage into 12 quiet, tense minutes, then graded it cold and blue.",tools:"CapCut, Blurrr"},
 {t:'Northbound',sm:1,d:'Travel film · Edit, sound design',len:'2:40',k:1,c:['#9fd3e8','#2f5d3a','#f2f1ec'],x:"A road trip north, told in 160 seconds. A music-led edit with layered field sound and slow, wide shots.",tools:"CapCut"},
 {t:'Pulse',sm:1,d:'Music video · Edit, VFX cleanup',len:'3:58',k:2,c:['#ef1d36','#14142b','#2f5bff'],x:"Fast cuts locked to every beat, with light VFX cleanup on the performance shots and a punchy red look.",tools:"Blurrr, CapCut, Blender"},
 {t:'Made by Hand',sm:1,d:'Brand film for a ceramics studio · Edit, grade',len:'1:30',k:3,c:['#e9d8c4','#a8552b','#2a1d16'],x:"A slow, warm film about clay, hands and fire, made for a small ceramics studio to open their shop page.",tools:"CapCut, Photoshop"},
 {t:'Weekly Drop',sm:1,d:'Social series, 24 vertical episodes · Edit, captions',len:'0:45',k:4,c:['#c6ff3d','#0a0a0a','#f2f1ec'],x:"24 vertical episodes with one shared look, animated captions and a hook in the first second of each.",tools:"CapCut, Blurrr"},
 {t:'Open Studio',sm:1,d:'Event recap · Multicam edit',len:'2:10',k:5,c:['#2b2b2b','#f2f1ec','#2f5bff'],x:"Three cameras, one evening. A two-minute recap cut and delivered the same night.",tools:"CapCut"}
];
const DESIGN=[
 {t:'Luffy Figurine',d:'Digital illustration · Figurine concept',img:'media/luffy-figurine.jpg',pdf:'media/luffy-figurine.pdf',ar:1632/1056,bg:'#f4f4f1',p:'#fff',ink:'#111',x:"A Gear 5 Luffy figurine drawn in Illustrator: the pose from four angles, plus the stand and how the pieces fit together.",tools:"Illustrator"},
 {t:'Forma',sm:1,d:'Brand identity · Packaging · Print',bg:'#d9d8d3',p:'#f6f5f1',ink:'#111',big:'forma',a:'Form & function',b:'Vol. 01',f:'A new perspective on everyday living.',r:'-3deg',low:1,x:"A calm identity for a homeware brand: a soft wordmark, an earthy palette and simple, honest packaging.",tools:"Illustrator, InDesign"},
 {t:'Still Studio',sm:1,d:'Typography · Poster series · Art direction',bg:'#1e1e1d',p:'#e4e3de',ink:'#111',big:'STILL<br>LOUD.',a:'Still Studio',b:'Poster no. 02',f:'Experiments in typography · 2026/001',r:'2deg',x:"A poster series that tests how loud type can get with only black, white and grey.",tools:"Illustrator, Photoshop"},
 {t:'Signal Festival',sm:1,d:'Event identity · Posters · Social',bg:'#2f5bff',p:'#0a0a0a',ink:'#2f5bff',big:'SIG<br>NAL',a:'Signal Fest',b:'08—10 Aug',f:'Three nights of sound and light.',r:'-2deg',x:"Identity for a three-night music festival, from street posters to animated social posts.",tools:"Illustrator, Photoshop, Blender"},
 {t:'Kiln & Co',sm:1,d:'Logo · Packaging · Signage',bg:'#cdb79e',p:'#2a1d16',ink:'#efe3d2',big:'kiln<br>&amp;co',a:'Ceramics',b:'Est. 2019',f:'Slow made, fired twice.',r:'3deg',low:1,x:"Logo, labels and shop signs for a ceramics studio, built around the round shape of a kiln.",tools:"Illustrator, Photoshop"},
 {t:'Fieldnotes',sm:1,d:'Editorial design · Magazine',bg:'#2f5d3a',p:'#f2f1ec',ink:'#2f5d3a',big:'Field<br>notes',a:'Issue 07',b:'Spring',f:'Walking, looking, writing it down.',r:'-1.5deg',x:"Layout and type system for a quarterly nature magazine, with room for big photos and long reads.",tools:"InDesign, Photoshop"},
 {t:'Halftone',sm:1,d:'Type specimen · Print',bg:'#ffd23f',p:'#111',ink:'#ffd23f',big:'Aa<br>Gg',a:'Halftone Sans',b:'Specimen',f:'Seven weights, one loud voice.',r:'2.5deg',x:"A specimen booklet for a display typeface in seven weights, printed in yellow and black.",tools:"InDesign, Illustrator"}
];

/* ---------- artwork ---------- */
let uid=0;
function thumb(v){
 if(v.src)return `<video class="th" src="${v.src}#t=${v.at||0}" muted loop playsinline preload="metadata" aria-hidden="true"></video>`;
 if(v.yt)return `<img class="th" src="https://i.ytimg.com/vi/${v.yt}/maxresdefault.jpg" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${v.yt}/mqdefault.jpg'" alt="" loading="lazy">`;
 const [a,b,c]=v.c,i=++uid;
 const g=`<defs><linearGradient id="g${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
 const scenes=[
  `<rect width="400" height="310" fill="url(#g${i})"/><circle cx="270" cy="175" r="60" fill="${b}"/>${[...Array(9)].map((_,k)=>`<rect x="${k*48-10}" y="${150-((k*37)%5)*22}" width="40" height="${200}" fill="${c}"/>`).join('')}${[...Array(20)].map((_,k)=>`<rect x="${(k*53)%390}" y="${160+((k*29)%7)*12}" width="5" height="7" fill="#ffd23f" opacity=".9"/>`).join('')}`,
  `<rect width="400" height="310" fill="url(#g${i})"/><path d="M0 210 L90 120 L150 170 L230 80 L320 160 L400 110 V310 H0Z" fill="${b}"/><path d="M0 250 L120 190 L260 240 L400 200 V310 H0Z" fill="#1d3a25"/><path d="M190 310 L210 236 L222 236 L260 310Z" fill="${c}" opacity=".85"/>`,
  `<rect width="400" height="310" fill="${b}"/>${[...Array(7)].map((_,k)=>`<circle cx="200" cy="160" r="${150-k*20}" fill="none" stroke="${k%2?c:a}" stroke-width="10"/>`).join('')}<path d="M170 310 C170 230 230 230 230 310Z M180 240 a20 24 0 1 0 40 0 a20 24 0 1 0 -40 0" fill="#0a0a0a"/>`,
  `<rect width="400" height="310" fill="url(#g${i})"/><ellipse cx="200" cy="262" rx="120" ry="18" fill="${c}" opacity=".35"/><path d="M140 120 C130 200 150 250 200 258 C250 250 270 200 260 120 Z" fill="${b}"/><ellipse cx="200" cy="120" rx="60" ry="14" fill="${c}"/><path d="M140 150 C200 165 200 165 260 150" stroke="${a}" stroke-width="4" fill="none" opacity=".6"/>`,
  `<rect width="400" height="310" fill="${b}"/>${[-110,0,110].map((x,k)=>`<rect x="${158+x}" y="${40+k*8}" width="94" height="${220-k*8}" rx="12" fill="${k==1?a:'#222'}"/><rect x="${168+x}" y="${190}" width="${60-k*10}" height="8" rx="4" fill="${k==1?'#0a0a0a':c}"/>`).join('')}<text x="205" y="150" text-anchor="middle" font-family="Inter Tight" font-weight="900" font-size="30" fill="#0a0a0a">EP.07</text>`,
  `<rect width="400" height="310" fill="${a}"/>${[...Array(6)].map((_,k)=>`<rect x="${12+(k%3)*128}" y="${12+Math.floor(k/3)*146}" width="120" height="138" rx="6" fill="${k==4?c:'#3a3a3a'}"/><circle cx="${72+(k%3)*128}" cy="${70+Math.floor(k/3)*146}" r="22" fill="${b}" opacity="${k==4?1:.5}"/>`).join('')}`
 ];
 return `<svg class="th" viewBox="0 0 400 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}${scenes[v.k]}<rect width="400" height="22" fill="#0a0a0a"/><rect y="288" width="400" height="22" fill="#0a0a0a"/></svg>`;
}
function poster(p){
 return `<div class="pst" style="background:${p.p};color:${p.ink};--r:${p.r}"><div class="sm"><span>${p.a}</span><span>${p.b}</span></div><div class="big"${p.low?' style="text-transform:none"':''}>${p.big}</div><div><hr><div class="ft">${p.f}</div></div></div>`;
}
/* each card's shape follows its picture: wide thumbnails make wide cards, tall videos make narrow ones (used in Selected work) */
const arOf=x=>x.ar||(x.yt?16/9:x.src||x.img?1.5:x.c?400/310:4/3.1);
const vCard=v=>`<a class="pc" href="#video" data-c="Play" data-pop="v${VIDEO.indexOf(v)}" style="--ar:${arOf(v).toFixed(4)}"><div class="frame"><div class="in" data-par>${thumb(v)}</div><span class="play"></span><span class="dur">${v.len}</span></div><div class="pmeta"><div><h3>${v.t}</h3><p>${v.d}</p></div><span class="tag vid">Video</span></div></a>`;
const dCard=p=>`<a class="pc" href="#design" data-c="View" data-pop="d${DESIGN.indexOf(p)}" style="--ar:${arOf(p).toFixed(4)}"><div class="frame" style="background:${p.bg}"><div class="in" data-par>${p.img?`<img class="dimg" src="${p.img}" alt="${p.t}" loading="lazy">`:poster(p)}</div></div><div class="pmeta"><div><h3>${p.t}</h3><p>${p.d}</p></div><span class="tag">Design</span></div></a>`;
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
  <a class="door v" href="#video" data-c="Watch"><div class="dtop"><span>${VIDEO.length} projects</span><span class="arrow">↗</span></div><svg class="shape" data-star="9" data-ink="#8a0a1d" viewBox="-110 -110 220 220" aria-hidden="true"></svg><div><h3 class="d">Video<br>editing</h3><p>Docs, brand films, music videos and social series.</p></div></a>
  <a class="door g" href="#design" data-c="Look"><div class="dtop"><span>${DESIGN.length} projects</span><span class="arrow">↗</span></div><svg class="shape" data-blob data-ink="#1c35c9" viewBox="-110 -110 220 220" aria-hidden="true"></svg><div><h3 class="d">Graphic<br>design</h3><p>Identities, posters, packaging and editorial.</p></div></a>
 </div>
</section>
<section class="band" style="padding-top:0">
 <div class="wrap sh"><h2 class="d" data-split>Selected<br>work</h2><p class="mute">Keep scrolling, the reel slides sideways.</p></div>
 <div class="hz" id="hz"><div class="hz-t">${[vCard(VIDEO[0]),dCard(DESIGN[0]),vCard(VIDEO[1]),dCard(DESIGN[1]),vCard(VIDEO[2]),dCard(DESIGN[2])].join('')}</div></div>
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
 <div class="sub"><span class="cue"><i></i>Scroll the reel</span><p>Pacing, rhythm and the right frame at the right moment. I edit, grade and finish films from 15 seconds to 15 minutes.</p></div>
</section>
<section class="wrap" style="padding-bottom:clamp(56px,8vw,120px)">
 <div class="reel" id="reel"><div class="scr" id="scr">${thumb(VIDEO[0])}</div>
 <div class="ctrl"><span class="rec"></span><span id="tc">00:00:00</span><div class="track" id="trk">${VIDEO.map((v,i)=>`<b style="flex:${[1,3,3,2,4,2,1.5,2.5][i]||2};background:${v.c[v.t==='Weekly Drop'?0:1]}"></b>`).join('')}<span class="head" id="hd"></span></div><span>02:00:00</span></div></div>
 <p class="lab" style="margin-top:12px">Showreel 2026 · scroll moves the playhead through the clips</p>
</section>
${mq(['Edit','Grade','Sound','Motion','Deliver'])}
<section class="band wrap"><div class="sh"><h2 class="d" data-split>Projects</h2><p class="mute">${VIDEO.length} films, edits and series.</p></div><div class="grid2">${VIDEO.map(vCard).join('')}</div></section>`,

design:()=>`
<section class="ph wrap">
 <svg class="blob" data-blob data-ink="#2f5bff" viewBox="-110 -110 220 220" aria-hidden="true"></svg>
 <p class="lab">Work / Graphic design</p>
 <h1 class="d" data-split>Graphic<br>by design<b>.</b></h1>
 <div class="sub"><span class="cue"><i></i>Scroll the wall</span><p>Bold identities, expressive type and tactile print. Graphic design with a point of view, and a little room to play.</p></div>
</section>
${mq(['Identity','Typography','Posters','Packaging','Editorial'])}
<section class="band wrap"><div class="sh"><h2 class="d" data-split>Projects</h2><p class="mute">${DESIGN.length} illustrations, identities and print pieces.</p></div><div class="grid2">${DESIGN.map(dCard).join('')}</div></section>`,

about:()=>`
<section class="ph wrap">
 <svg class="blob" data-bolt data-c="Zap" viewBox="-110 -110 220 220" aria-hidden="true"></svg>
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
 <div class="sh"><h2 class="d" data-split>How it<br>goes</h2></div>
 <div class="steps">${[
  ['Listen','We talk goals, audience and deadline. I send a short plan.','<circle cx="28" cy="28" r="22" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="28" cy="28" r="8" fill="#ef1d36"/>'],
  ['Shape','Moodboards, rough cuts and first sketches to pick a direction.','<path d="M6 46 L28 8 L50 46Z" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="28" cy="34" r="6" fill="#2f5bff"/>'],
  ['Make','The full edit and design system, with two rounds of changes.','<rect x="6" y="6" width="44" height="44" rx="10" fill="none" stroke="currentColor" stroke-width="4"/><rect x="20" y="20" width="16" height="16" fill="#ef1d36"/>'],
  ['Deliver','Final files in every size you need, plus the source files.','<path d="M28 4 L33 22 L52 28 L33 34 L28 52 L23 34 L4 28 L23 22Z" fill="#2f5bff"/>']
 ].map(s=>`<div class="step glass"><svg viewBox="0 0 56 56" aria-hidden="true">${s[2]}</svg><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>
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
 const home=svg.classList.contains('atom'), id='blt'+(++boltId), D=home?10:16, HD=15;
 svg._gb=1;
 svg.innerHTML=`<defs><path id="${id}p" d="${BOLT}"/><filter id="${id}" filterUnits="userSpaceOnUse" x="-220" y="-220" width="440" height="440"><feGaussianBlur stdDeviation="16"/></filter><radialGradient id="${id}g"><stop offset="0" style="stop-color:var(--boltc,var(--acc));stop-opacity:.55"/><stop offset=".35" style="stop-color:var(--boltc,var(--acc));stop-opacity:.3"/><stop offset=".65" style="stop-color:var(--boltc,var(--acc));stop-opacity:.1"/><stop offset="1" style="stop-color:var(--boltc,var(--acc));stop-opacity:0"/></radialGradient></defs>
<circle class="halo" r="170" fill="url(#${id}g)" opacity=".55"/>
<g class="arcs" fill="none" style="stroke:var(--arcc,#fff)" stroke-linecap="round" stroke-linejoin="round"></g>
<g class="bz"><use class="bglow" href="#${id}p" fill="var(--boltc,var(--acc))" filter="url(#${id})" opacity=".45"/><g class="ol">${[...Array(D)].map(()=>`<use href="#${id}p" fill="#000" stroke="#000" stroke-width="9" stroke-linejoin="round"/>`).join('')}</g>${[...Array(D)].map(()=>`<use href="#${id}p" stroke-linejoin="round"/>`).join('')}</g>`;
 const bz=svg.querySelector('.bz'), glow=svg.querySelector('.bglow'), halo=svg.querySelector('.halo'), arcs=svg.querySelector('.arcs');
 if(home)glow.remove();
 const layers=[...svg.querySelectorAll('.bz>use:not(.bglow)')], outl=[...svg.querySelectorAll('.ol>use')];
 let hov=0, e=0, hit=0, n=0, lastT=0, gl=.3, spin0=-9, yaw=0;
 const p0=()=>Math.max(e,hit);
 svg.addEventListener('pointerenter',()=>hov=1);
 svg.addEventListener('pointerleave',()=>hov=0);
 svg.addEventListener('click',()=>{hit=1;spin0=performance.now()/1000;strike(svg)});
 /* a few sparks jumping off the edges of the bolt */
 const spark=(count,len)=>{
  let h='';
  for(let i=0;i<count;i++){
   const k=Math.floor(Math.random()*BOLT_PTS.length), a=BOLT_PTS[k], b=BOLT_PTS[(k+1)%BOLT_PTS.length], u=Math.random();
   const x=a[0]+(b[0]-a[0])*u, y=a[1]+(b[1]-a[1])*u, ang=Math.atan2(y,x)+(Math.random()-.5)*1.4, L=len*(.6+Math.random()*.7);
   const pts=jag(x,y,x+Math.cos(ang)*L,y+Math.sin(ang)*L,L*.5,4);
   h+=`<polyline points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" stroke-width="${(1+Math.random()*1.4).toFixed(1)}"/>`;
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
  /* the extruded layers: later in the list is always nearer, so the front face is drawn last */
  const lit=Math.round(120+90*Math.abs(sn));
  layers.forEach((u,i)=>{
   const z=(i/(D-1)*2-1)*HD*dir, face=i===D-1, back=i===0;
   u.setAttribute('transform',`translate(${(z*sn).toFixed(2)},0) scale(${c.toFixed(3)},1)`);
   const side=`rgb(${lit},${lit},${lit-4})`;
   u.setAttribute('fill',face?'var(--ink)':back?'#cfcec9':side);
   u.setAttribute('stroke',face?'#000':side);
   u.setAttribute('stroke-width',face?3:2);
   outl[i].setAttribute('transform',`translate(${(z*sn).toFixed(2)},0) scale(${c.toFixed(3)},1)`);
  });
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
/* the big strike: forked lightning from the top of the screen down to the icon, a white flash and a shake */
let zap=null, zc=null;
function strike(svg){
 if(RM)return;
 if(!zap){zap=document.createElement('canvas');zap.className='zap';zap.setAttribute('aria-hidden','true');document.body.appendChild(zap);zc=zap.getContext('2d')}
 const d=Math.min(devicePixelRatio||1,2), W=innerWidth, H=innerHeight;
 zap.width=W*d;zap.height=H*d;zc.setTransform(d,0,0,d,0,0);
 const r=svg.getBoundingClientRect(), tx=r.left+r.width/2, ty=r.top+r.height*.3;
 const acc=getComputedStyle(svg).getPropertyValue('--boltc').trim()||getComputedStyle(document.documentElement).getPropertyValue('--acc').trim()||'#2f5bff', core='#fff';
 const make=()=>{
  const out=[];
  for(let m=0;m<2;m++){
   const sx=tx+(Math.random()-.5)*W*.7, main=jag(sx,-20,tx+(Math.random()-.5)*20,ty,Math.max(160,Math.abs(ty)*.35),7);
   out.push({p:main,w:m?2.4:4});
   for(let b=0;b<3;b++){
    const i=Math.floor(main.length*(.15+Math.random()*.6)), s=main[i], a=Math.atan2(ty-s[1],tx-s[0])+(Math.random()<.5?-1:1)*(.5+Math.random()*.7), L=80+Math.random()*220;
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
const seen=new WeakSet();
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target)));
function buildShapes(){
 io.disconnect();
 shapes=$$('[data-star],[data-bolt],[data-blob]').map(s=>{io.observe(s);return{s,f:s.hasAttribute('data-bolt')?mkBolt(s):s.hasAttribute('data-blob')?mkBlob(s):mkStar(s)}});
 mqs=$$('[data-mq]').map(el=>({el,w:1}));
 measure();
 shapes.forEach(o=>o.f(1));
}
/* read layout in one batch, a few times a second, never between writes */
let mqs=[], docH=1;
function measure(){
 shapes.forEach(o=>{if(seen.has(o.s)||!o.s._r)o.s._r=o.s.getBoundingClientRect()});
 mqs.forEach(m=>m.w=m.el.scrollWidth/2||1);
 docH=document.documentElement.scrollHeight-innerHeight;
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
const NOPAINT='.tp .pop-card,.pc,.door,.obox,.ofc,.step,.glass,.mq,.reel,.cta,.top,.tools,.chips,.btn,.pop,.hfoot,a,button,p,li,h3,.ln>span,.w,svg';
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
/* a soft copy of a finished shape, made once. the shadow of a white shape is a blurred white shape, and it works in every browser */
const BLUR=4, BP=14;
function blurDrop(o){
 const b=document.createElement('canvas'), W=o.cv.width+BP*2*dpr, H=o.cv.height+BP*2*dpr, far=W+50;
 b.width=W;b.height=H;
 const x=b.getContext('2d');x.shadowColor='#fff';x.shadowBlur=BLUR*2*dpr;x.shadowOffsetX=far;
 for(let i=0;i<2;i++)x.drawImage(o.cv,BP*dpr-far,BP*dpr); /* twice, so thin strokes stay bright enough */
 o.bl=b;o.bw=W/dpr;o.bh=H/dpr;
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
  }
  const c=Math.cos(o.rot), sn=Math.sin(o.rot);
  pc.setTransform(dpr*c,dpr*sn,-dpr*sn,dpr*c,dpr*o.x,dpr*o.y);
  /* sharp while it is being drawn, then it melts into its blurred copy, so the trail behind the cursor goes soft */
  if(draw>=1&&!o.bl)blurDrop(o);
  const k=Math.min(1,Math.max(0,(o.age-350)/450));
  if(k<1){pc.globalAlpha=fade*(1-k);pc.drawImage(o.cv,-o.ox,-o.oy,o.w,o.h)}
  if(k>0){pc.globalAlpha=fade*k;pc.drawImage(o.bl,-o.ox-BP,-o.oy-BP,o.bw,o.bh)}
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
document.addEventListener('pointerover',e=>{const a=e.target.closest('[data-c]');cur.classList.toggle('big',!!a);cur.firstChild.textContent=a?a.dataset.c:''});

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
  $$('.pc').forEach(el=>{if(!el.closest('#hz'))G.from(el,{y:90,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 94%'}})});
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
  const hz=$('#hz');
  if(hz){
   const mm=G.matchMedia();
   mm.add('(min-width:761px)',()=>{
    const tr=$('.hz-t',hz), dist=()=>tr.scrollWidth-innerWidth;
    /* measure the real media once it loads, in case a file's shape differs from the data */
    const fit=(el,w,h)=>{if(w&&h){el.closest('.pc').style.setProperty('--ar',(w/h).toFixed(4));ST.refresh()}};
    $$('video.th',tr).forEach(v=>v.readyState>=1?fit(v,v.videoWidth,v.videoHeight):v.addEventListener('loadedmetadata',()=>fit(v,v.videoWidth,v.videoHeight),{once:true}));
    $$('img.th,img.dimg',tr).forEach(i=>i.complete?fit(i,i.naturalWidth,i.naturalHeight):i.addEventListener('load',()=>fit(i,i.naturalWidth,i.naturalHeight),{once:true}));
    G.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:hz,start:'center center',end:()=>'+='+dist(),pin:true,scrub:1,invalidateOnRefresh:true}});
    $$('.pc',tr).forEach((c,i)=>G.from(c,{rotate:i%2?5:-5,y:i%2?40:-40,ease:'none',scrollTrigger:{trigger:hz,start:'top bottom',end:'center center',scrub:true}}));
   });
  }
  const reel=$('#reel');
  if(reel){
   const hd=$('#hd'), tc=$('#tc'), scr=$('#scr'), mm=G.matchMedia();
   let last=-1;
   const upd=p=>{
    hd.style.left=(p*100).toFixed(2)+'%';
    const s=Math.floor(p*120), f=Math.floor(p*120*24)%24;
    tc.textContent=`00:${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}:${String(f).padStart(2,'0')}`;
    const w=[3,2,4,2,1.5,2.5], tot=w.reduce((a,b)=>a+b);let acc=0,ix=0;
    for(let i=0;i<w.length;i++){acc+=w[i]/tot;if(p<=acc){ix=i;break}ix=i}
    if(ix!==last){last=ix;scr.innerHTML=thumb(VIDEO[ix]);const rv=scr.querySelector('video');if(rv)rv.play().catch(()=>{});G.fromTo(scr.firstChild,{scale:1.12,opacity:.3},{scale:1,opacity:1,duration:.6,ease:'expo.out'})}
   };
   mm.add('(min-width:761px)',()=>{ST.create({trigger:reel,start:'center center',end:'+=1600',pin:true,scrub:true,onUpdate:s=>upd(s.progress)})});
   mm.add('(max-width:760px)',()=>{ST.create({trigger:reel,start:'top 80%',end:'bottom 20%',scrub:true,onUpdate:s=>upd(s.progress)})});
   G.from(reel,{clipPath:'inset(12% 18% 12% 18% round 40px)',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:reel,start:'top 85%'}});
  }
  const say=$('#say');
  if(say){
   say.innerHTML=say.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');
   G.fromTo($$('.w',say),{opacity:.14},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:say,start:'top 80%',end:'bottom 45%',scrub:true}});
  }
  $$('.tools span').forEach((s,i)=>G.from(s,{y:80,rotate:i%2?12:-12,opacity:0,duration:1,ease:'back.out(1.6)',delay:i*.05,scrollTrigger:{trigger:'.tools',start:'top 90%'}}));
  $$('.step').forEach((s,i)=>G.from(s,{y:60,opacity:0,duration:1,delay:i*.1,ease:'expo.out',scrollTrigger:{trigger:'.steps',start:'top 88%'}}));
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
const resetWipe=()=>{WL.forEach(l=>Object.assign(l,{a:100,b:100,ba:0,bb:0}));drawWipe();G.set(wname,{yPercent:115})};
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
 setAcc(n);wname.textContent=NAMES[n];
 const done=()=>{G.killTweensOf([...WL,wname]);resetWipe();G.set(app,{clearProps:'transform,opacity'});busy=false;clearTimeout(safe);const want=location.hash.slice(1);if(P[want]&&want!==route)nav()};
 const safe=setTimeout(()=>{if(route!==n)show(n);done()},4500);
 const E='power3.inOut', tl=G.timeline({onUpdate:drawWipe,onComplete:done});
 /* move one edge of a layer, while its middle swells and settles like liquid */
 const flow=(l,edge,k,v,at,d)=>{tl.to(l,{[edge]:0,duration:d,ease:E},at);tl.to(l,{keyframes:{[k]:[0,v,0],easeEach:'sine.inOut'},duration:d,ease:'none'},at)};
 tl.to(app,{y:-40,opacity:.3,duration:.6,ease:'power3.in'},0);
 flow(WL[0],'a','ba',24,0,.8);
 flow(WL[1],'a','ba',30,.14,.8);
 tl.to(wname,{yPercent:0,duration:.65,ease:'expo.out'},.62)
  .add(()=>{G.set(app,{clearProps:'transform,opacity'});try{show(n)}catch(err){console.error(err)}},.98)
  .to(wname,{yPercent:-115,duration:.45,ease:'power3.in'},1.3);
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
let popKey=null, popBack=null, pvRaf=0;
function fillPop(key){
 popKey=key;cancelAnimationFrame(pvRaf);
 const vid=key[0]==='v', list=vid?VIDEO:DESIGN, i=+key.slice(1), p=list[i];
 popK.textContent=`${vid?'Video':'Design'} · ${i+1} / ${list.length}`;
 popT.textContent=p.t;popD.textContent=p.d;popB.textContent=p.x;$('.pop-note',pop).hidden=!p.sm;
 popF.innerHTML=`<dt>Role</dt><dd>${vid?'Edit, colour and sound':'Design and art direction'}</dd><dt>Tools</dt><dd class="tl">${p.tools.split(', ').map(t=>TOOL[t]?`<span role="button" tabindex="0" data-tool="${t}" aria-haspopup="dialog">${ico(t)}${t}</span>`:`<span>${t}</span>`).join('')}</dd><dt>${vid?'Length':'Year'}</dt><dd>${vid?p.len:'2026'}</dd>`+(p.tt?`<dt>Watch</dt><dd><a href="${p.tt}" target="_blank" rel="noopener">On TikTok ↗</a></dd>`:'')+(p.yt?`<dt>Watch</dt><dd><a href="https://youtu.be/${p.yt}" target="_blank" rel="noopener">On YouTube ↗</a></dd>`:'')+(p.img?`<dt>View</dt><dd><a href="${p.pdf||p.img}" target="_blank" rel="noopener">${p.pdf?'Full PDF':'Full size'} ↗</a></dd>`:'');
 if(vid&&p.src){
  popM.innerHTML=`<div class="pv"><video class="pv-v" src="${p.src}" controls autoplay playsinline></video></div>`;
 }else if(vid&&p.yt){
  popM.innerHTML=`<div class="pv"><iframe class="pv-v" src="https://www.youtube-nocookie.com/embed/${p.yt}?autoplay=1&rel=0" title="${p.t}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
 }else if(vid){
  popM.innerHTML=`<div class="pv"><div class="pv-scr">${thumb(p)}</div><span class="pv-tag">Sample preview</span><div class="pv-bar glass"><button type="button" class="pv-pp" aria-label="Play"></button><div class="pv-tr"><i></i></div><span class="pv-tc">0:00 / ${p.len}</span></div></div>`;
  const pp=$('.pv-pp',popM), bar=$('.pv-tr i',popM), tc=$('.pv-tc',popM), sv=$('.pv-scr svg',popM);
  const [m,s]=p.len.split(':').map(Number), total=m*60+s;
  let prog=0, playing=false, last=0;
  const paintBar=()=>{const sec=Math.floor(prog*total);bar.style.transform=`scaleX(${prog})`;tc.textContent=`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')} / ${p.len}`;sv.style.transform=`scale(${1+prog*.12})`};
  const tick=now=>{if(!playing)return;prog=Math.min(1,prog+(now-last)/9000);last=now;paintBar();if(prog>=1){playing=false;pp.classList.remove('on');pp.setAttribute('aria-label','Play');return}pvRaf=requestAnimationFrame(tick)};
  pp.addEventListener('click',()=>{playing=!playing;pp.classList.toggle('on',playing);pp.setAttribute('aria-label',playing?'Pause':'Play');if(playing){if(prog>=1)prog=0;last=performance.now();pvRaf=requestAnimationFrame(tick)}});
  $('.pv-tr',popM).addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();prog=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));paintBar()});
 }else if(p.img){
  popM.innerHTML=`<div class="pd" style="background:${p.bg}"><img class="pd-img" src="${p.img}" alt="${p.t}"></div>`;
 }else{
  popM.innerHTML=`<div class="pd" style="background:${p.bg}"><div class="pd-in">${poster(p)}</div><div class="pd-sw">${[p.bg,p.p,p.ink].map(c=>`<span style="background:${c}"></span>`).join('')}</div></div>`;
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
 cancelAnimationFrame(pvRaf);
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
