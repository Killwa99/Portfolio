{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const G=window.gsap, ST=window.ScrollTrigger;
if(G&&ST)G.registerPlugin(ST);

/* ---------- data (sample) ---------- */
const VIDEO=[
 {t:'Night Shift',d:'Short documentary · Edit, colour grade',len:'12:04',k:0,c:['#1b2a6b','#ef1d36','#0a0a0a']},
 {t:'Northbound',d:'Travel film · Edit, sound design',len:'2:40',k:1,c:['#9fd3e8','#2f5d3a','#f2f1ec']},
 {t:'Pulse',d:'Music video · Edit, VFX cleanup',len:'3:58',k:2,c:['#ef1d36','#14142b','#2f5bff']},
 {t:'Made by Hand',d:'Brand film for a ceramics studio · Edit, grade',len:'1:30',k:3,c:['#e9d8c4','#a8552b','#2a1d16']},
 {t:'Weekly Drop',d:'Social series, 24 vertical episodes · Edit, captions',len:'0:45',k:4,c:['#c6ff3d','#0a0a0a','#f2f1ec']},
 {t:'Open Studio',d:'Event recap · Multicam edit',len:'2:10',k:5,c:['#2b2b2b','#f2f1ec','#2f5bff']}
];
const DESIGN=[
 {t:'Forma',d:'Brand identity · Packaging · Print',bg:'#d9d8d3',p:'#f6f5f1',ink:'#111',big:'forma',a:'Form & function',b:'Vol. 01',f:'A new perspective on everyday living.',r:'-3deg',low:1},
 {t:'Still Studio',d:'Typography · Poster series · Art direction',bg:'#1e1e1d',p:'#e4e3de',ink:'#111',big:'STILL<br>LOUD.',a:'Still Studio',b:'Poster no. 02',f:'Experiments in typography · 2026/001',r:'2deg'},
 {t:'Signal Festival',d:'Event identity · Posters · Social',bg:'#2f5bff',p:'#0a0a0a',ink:'#2f5bff',big:'SIG<br>NAL',a:'Signal Fest',b:'08—10 Aug',f:'Three nights of sound and light.',r:'-2deg'},
 {t:'Kiln & Co',d:'Logo · Packaging · Signage',bg:'#cdb79e',p:'#2a1d16',ink:'#efe3d2',big:'kiln<br>&amp;co',a:'Ceramics',b:'Est. 2019',f:'Slow made, fired twice.',r:'3deg',low:1},
 {t:'Fieldnotes',d:'Editorial design · Magazine',bg:'#2f5d3a',p:'#f2f1ec',ink:'#2f5d3a',big:'Field<br>notes',a:'Issue 07',b:'Spring',f:'Walking, looking, writing it down.',r:'-1.5deg'},
 {t:'Halftone',d:'Type specimen · Print',bg:'#ffd23f',p:'#111',ink:'#ffd23f',big:'Aa<br>Gg',a:'Halftone Sans',b:'Specimen',f:'Seven weights, one loud voice.',r:'2.5deg'}
];

/* ---------- artwork ---------- */
let uid=0;
function thumb(v){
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
const vCard=v=>`<a class="pc" href="#video" data-c="Play"><div class="frame"><div class="in" data-par>${thumb(v)}</div><span class="play"></span><span class="dur">${v.len}</span></div><div class="pmeta"><div><h3>${v.t}</h3><p>${v.d}</p></div><span class="tag vid">Video</span></div></a>`;
const dCard=p=>`<a class="pc" href="#design" data-c="View"><div class="frame" style="background:${p.bg}"><div class="in" data-par>${poster(p)}</div></div><div class="pmeta"><div><h3>${p.t}</h3><p>${p.d}</p></div><span class="tag">Design</span></div></a>`;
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
 <div class="hz" id="hz"><div class="hz-t">${[vCard(VIDEO[0]),dCard(DESIGN[0]),vCard(VIDEO[2]),dCard(DESIGN[2]),vCard(VIDEO[1]),dCard(DESIGN[1])].join('')}</div></div>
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
 <svg class="atom" data-tv viewBox="-110 -110 220 220" aria-hidden="true"></svg></div>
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
 <div class="ctrl"><span class="rec"></span><span id="tc">00:00:00</span><div class="track" id="trk">${VIDEO.map((v,i)=>`<b style="flex:${[3,2,4,2,1.5,2.5][i]};background:${v.c[i==4?0:1]}"></b>`).join('')}<span class="head" id="hd"></span></div><span>02:00:00</span></div></div>
 <p class="lab" style="margin-top:12px">Showreel 2026 · scroll moves the playhead through the clips</p>
</section>
${mq(['Edit','Grade','Sound','Motion','Deliver'])}
<section class="band wrap"><div class="sh"><h2 class="d" data-split>Projects</h2><p class="mute">${VIDEO.length} recent films and series.</p></div><div class="grid2">${VIDEO.map(vCard).join('')}</div></section>`,

design:()=>`
<section class="ph wrap">
 <svg class="blob" data-blob data-ink="#2f5bff" viewBox="-110 -110 220 220" aria-hidden="true"></svg>
 <p class="lab">Work / Graphic design</p>
 <h1 class="d" data-split>Graphic<br>by design<b>.</b></h1>
 <div class="sub"><span class="cue"><i></i>Scroll the wall</span><p>Bold identities, expressive type and tactile print. Graphic design with a point of view, and a little room to play.</p></div>
</section>
${mq(['Identity','Typography','Posters','Packaging','Editorial'])}
<section class="band wrap"><div class="sh"><h2 class="d" data-split>Projects</h2><p class="mute">${DESIGN.length} identities, posters and print pieces.</p></div><div class="grid2">${DESIGN.map(dCard).join('')}</div></section>`,

about:()=>`
<section class="ph wrap">
 <svg class="blob" data-tv viewBox="-110 -110 220 220" aria-hidden="true"></svg>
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
 <div class="tools">${['Illustrator','Photoshop','InDesign','Blender','Blurrr','CapCut','PowerPoint'].map(t=>`<span>${t}</span>`).join('')}</div>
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
/* old TV: white noise on the screen, wobbling antennas, leans toward the mouse, jolts with scroll */
let tvId=0;
function mkTV(svg){
 const id='tvn'+(++tvId), S='stroke="var(--ink)" stroke-linecap="round"';
 svg.innerHTML=`<defs><filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="0"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="2.4" intercept="-.7"/><feFuncG type="linear" slope="2.4" intercept="-.7"/><feFuncB type="linear" slope="2.4" intercept="-.7"/><feFuncA type="table" tableValues="1 1"/></feComponentTransfer></filter><clipPath id="${id}c"><rect x="-80" y="-40" width="124" height="100" rx="18"/></clipPath></defs>
<g class="tv">
 <g class="ant"><line x1="-6" y1="-56" x2="-46" y2="-98" ${S} stroke-width="4"/><circle cx="-46" cy="-98" r="5" fill="var(--ink)"/></g>
 <g class="ant"><line x1="6" y1="-56" x2="40" y2="-102" ${S} stroke-width="4"/><circle cx="40" cy="-102" r="5" fill="var(--ink)"/></g>
 <rect x="-98" y="-58" width="196" height="136" rx="26" fill="#0a0a0a" stroke="var(--ink)" stroke-width="5"/>
 <g clip-path="url(#${id}c)"><rect x="-80" y="-40" width="124" height="100" filter="url(#${id})"/><rect class="roll" x="-80" y="-40" width="124" height="18" fill="#fff" opacity=".2"/></g>
 <rect x="-80" y="-40" width="124" height="100" rx="18" fill="none" stroke="var(--ink)" stroke-width="3"/>
 <circle cx="70" cy="-22" r="10" fill="none" stroke="var(--ink)" stroke-width="3"/><line class="k1" x1="70" y1="-22" x2="70" y2="-30" ${S} stroke-width="3"/>
 <circle cx="70" cy="8" r="10" fill="none" stroke="var(--ink)" stroke-width="3"/><line class="k2" x1="70" y1="8" x2="70" y2="0" ${S} stroke-width="3"/>
 ${[30,40,50].map(y=>`<line x1="60" y1="${y}" x2="80" y2="${y}" ${S} stroke-width="3" opacity=".6"/>`).join('')}
 <line x1="-62" y1="78" x2="-74" y2="100" ${S} stroke-width="5"/><line x1="62" y1="78" x2="74" y2="100" ${S} stroke-width="5"/>
</g>`;
 const g=svg.querySelector('.tv'), turb=svg.querySelector('feTurbulence'), roll=svg.querySelector('.roll'), ants=svg.querySelectorAll('.ant'), k1=svg.querySelector('.k1'), k2=svg.querySelector('.k2');
 let n=0;
 return t=>{
  const r=svg._r||{left:0,top:0,width:1,height:1}, mx=Math.max(-1,Math.min(1,(mouse.x-r.left-r.width/2)/innerWidth*2));
  if(++n%2===0)turb.setAttribute('seed',n%97);
  roll.setAttribute('y',(-58+(t*40)%130).toFixed(1));
  const kick=Math.min(Math.abs(vel)*.25,8);
  g.setAttribute('transform',`translate(0,${(Math.sin(t*2)*2-kick*.4).toFixed(1)}) rotate(${(mx*7+Math.sin(t*1.3)*1.5).toFixed(1)})`);
  ants[0].setAttribute('transform',`rotate(${(Math.sin(t*2.6)*6+kick).toFixed(1)} -6 -56)`);
  ants[1].setAttribute('transform',`rotate(${(Math.sin(t*2.2+1)*6-kick).toFixed(1)} 6 -56)`);
  k1.setAttribute('transform',`rotate(${(t*40%360).toFixed(0)} 70 -22)`);
  k2.setAttribute('transform',`rotate(${(mx*120).toFixed(0)} 70 8)`);
 };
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
 shapes=$$('[data-star],[data-tv],[data-blob]').map(s=>{io.observe(s);return{s,f:s.hasAttribute('data-tv')?mkTV(s):s.hasAttribute('data-blob')?mkBlob(s):mkStar(s)}});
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
/* paint brush: the mouse paints on a layer that inverts what is under it, so white on black and black on white */
const paint=$('#paint'), pc=paint.getContext('2d'), fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&!RM;
let dpr=1, lastPaint=-1e9, lastMove=0, bp=null, bw=14, dirty=false;
function sizePaint(){dpr=Math.min(devicePixelRatio||1,2);paint.width=innerWidth*dpr;paint.height=innerHeight*dpr;pc.setTransform(dpr,0,0,dpr,0,0);pc.lineCap='round';pc.lineJoin='round'}
if(fine){sizePaint();addEventListener('resize',sizePaint)}else paint.remove();
const bristles=[...Array(7)].map((_,i)=>({o:(i-3)/3,w:.12+Math.random()*.2,a:.3+Math.random()*.5}));
function brush(x,y,now){
 if(!bp||now-lastMove>140){bp={x,y,mx:x,my:y};lastMove=now;return}
 lastMove=now;
 const dx=x-bp.x, dy=y-bp.y, d=Math.hypot(dx,dy);if(d<1.5)return;
 bw+=(Math.max(5,Math.min(30,34-d*.6))-bw)*.3; /* slow strokes are fat, fast ones thin out */
 const mx=(bp.x+x)/2, my=(bp.y+y)/2, nx=-dy/d, ny=dx/d;
 pc.globalCompositeOperation='source-over';pc.strokeStyle='#fff';
 pc.globalAlpha=1;pc.lineWidth=bw;pc.beginPath();pc.moveTo(bp.mx,bp.my);pc.quadraticCurveTo(bp.x,bp.y,mx,my);pc.stroke();
 for(const b of bristles){const o=b.o*bw*.66;pc.globalAlpha=b.a;pc.lineWidth=Math.max(1,bw*b.w);pc.beginPath();pc.moveTo(bp.mx+nx*o,bp.my+ny*o);pc.quadraticCurveTo(bp.x+nx*o,bp.y+ny*o,mx+nx*o,my+ny*o);pc.stroke()}
 bp={x,y,mx,my};lastPaint=now;dirty=true;
}
/* the paint slowly dries away, then the layer is wiped clean */
function fadePaint(now){
 if(!dirty)return;
 const age=now-lastPaint;
 if(age>3200){pc.clearRect(0,0,innerWidth,innerHeight);dirty=false;return}
 if(age>500){pc.globalCompositeOperation='destination-out';pc.globalAlpha=age>2200?.12:.045;pc.fillRect(0,0,innerWidth,innerHeight)}
}
if(fine){
 addEventListener('pointermove',e=>brush(e.clientX,e.clientY,performance.now()));
 document.addEventListener('pointerleave',()=>{bp=null});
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
 if(fine)fadePaint(now);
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
    if(ix!==last){last=ix;scr.innerHTML=thumb(VIDEO[ix]);G.fromTo(scr.firstChild,{scale:1.12,opacity:.3},{scale:1,opacity:1,duration:.6,ease:'expo.out'})}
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
addEventListener('hashchange',nav);
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 const h=a.getAttribute('href');
 if(h==='#talk'){e.preventDefault();goTo('#talk');return}
 if(h===location.hash||(h==='#home'&&!location.hash&&route==='home')){e.preventDefault();if(!a.classList.contains('pc'))goTo(0)}
});
$('#totop').addEventListener('click',()=>goTo(0));
addEventListener('resize',()=>ST&&ST.refresh());
nav();
}
