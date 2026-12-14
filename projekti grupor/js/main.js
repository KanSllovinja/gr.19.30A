const S=[
{n:'Vila Adriatiku',c:'Sarandë',t:'sea',p:85,r:9.2,k:412,
 d:'Vilë me pamje nga deti, 200 m nga plazhi. Mëngjesi përfshihet në çmim.',
 a:['Wi-Fi falas','Klima','Mëngjes','Parking','Ballkon'],
 img:['images/villa1.jpg','images/villa2.jpg','images/villa3.jpg']},
{n:'Hotel Bjeshka',c:'Pejë',t:'mtn',p:62,r:8.8,k:268,
 d:'Hotel i qetë në këmbë të Bjeshkëve të Nemuna, ideal për ecje dhe pushim.',
 a:['Wi-Fi falas','Restorant','Parking','Oxhak','Shtigje'],
 img:['images/bjeshka1.jpg','images/bjeshka2.jpg','images/bjeshka3.jpg']},
{n:'Qendra Suite',c:'Prishtinë',t:'city',p:55,r:9.0,k:531,
 d:'Apartament modern në qendër të Prishtinës, afër Bulevardit Nënë Tereza.',
 a:['Wi-Fi falas','Klima','Kuzhinë','Lift','Check-in 24/7']},
{n:'Kasolle Ohri',c:'Pogradec',t:'room',p:70,r:9.4,k:187,
 d:'Dhomë e ngrohtë me pamje nga liqeni i Ohrit dhe terrasë private.',
 a:['Wi-Fi falas','Terracë','Mëngjes','Kajak','Ngrohje']}
];
const cats=['Pastërtia','Vendndodhja','Stafi','Vlera'];
const revs=[
 ['Arben K.','Pamje e mrekullueshme dhe staf shumë i sjellshëm. Do të kthehemi.',5],
 ['Elira M.','Dhoma e pastër, mëngjesi i shijshëm. Çmim i arsyeshëm.',5],
 ['Marko D.','Vendndodhje e shkëlqyer. Parkingu pak i ngushtë.',4]
];
let cur=0,si=0,timer,dates={};
const $=s=>document.querySelector(s);

/* ---------- ILUSTRIME (për vendet pa foto) ---------- */
function scene(t,v){
 const P=[['#f9d59b','#f4a261'],['#9bd1e5','#e8f4f8'],['#c3a9e0','#f6c5b0'],['#2b4a6f','#f0b429']][v%4];
 let g=`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g${t}${v}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[0]}"/><stop offset="1" stop-color="${P[1]}"/></linearGradient></defs><rect width="800" height="500" fill="url(#g${t}${v})"/>`;
 const sx=140+v*170;
 if(t==='sea')g+=`<circle cx="${sx}" cy="130" r="48" fill="#fff6d6"/><rect y="290" width="800" height="210" fill="#1f7a8c"/><path d="M0 330q50-20 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0" stroke="#9fd8e3" stroke-width="5" fill="none"/><path d="M0 400q50-20 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0" stroke="#6fb9c9" stroke-width="5" fill="none"/><rect x="${520-v*60}" y="230" width="150" height="80" fill="#fff"/><path d="M${510-v*60} 230l85-50 85 50z" fill="#d9663f"/><rect x="${560-v*60}" y="260" width="30" height="50" fill="#1f7a8c"/>`;
 else if(t==='mtn')g+=`<circle cx="${sx}" cy="110" r="38" fill="#fff6d6"/><path d="M0 400L200 150l120 150 100-120 160 220z" fill="#4b5d73"/><path d="M200 150l-40 50 40-15 30 25z" fill="#fff"/><path d="M300 400L520 120l300 280z" fill="#35465a"/><path d="M520 120l-50 70 50-20 45 25z" fill="#fff"/><rect y="380" width="800" height="120" fill="#2f6b4f"/>${[80,160,640,720].map(x=>`<path d="M${x} 380l25 70h-50z" fill="#1d4d38"/>`).join('')}`;
 else if(t==='city')g+=`<circle cx="${sx}" cy="120" r="40" fill="#fff6d6"/>${[40,150,260,380,500,620,710].map((x,i)=>`<rect x="${x}" y="${180+((i+v)%3)*50}" width="90" height="${320-((i+v)%3)*50}" fill="${i%2?'#2d4059':'#3e5675'}"/>`).join('')}${[60,170,280,400,520,640].map(x=>`<rect x="${x}" y="260" width="12" height="16" fill="#ffd96b"/><rect x="${x+30}" y="300" width="12" height="16" fill="#ffd96b"/>`).join('')}`;
 else g+=`<rect width="800" height="500" fill="#eadfca"/><rect x="${480-v*40}" y="60" width="220" height="200" fill="url(#g${t}${v})" stroke="#8a6a46" stroke-width="10"/><rect x="60" y="300" width="460" height="110" rx="10" fill="#fff"/><rect x="60" y="260" width="140" height="60" rx="10" fill="#e8d8b8"/><rect x="40" y="400" width="500" height="20" fill="#8a6a46"/><circle cx="660" cy="380" r="30" fill="#6b8f71"/>`;
 return g+'</svg>';
}

/* Foto reale nëse ka; përndryshe ilustrim. Fotot vertikale mbushen me sfond të turbullt. */
const pic=(s,v)=>{
 if(!s.img)return scene(s.t,v);
 const u=s.img[v%s.img.length];
 return `<span style="display:block;position:relative;width:100%;height:100%;overflow:hidden;background:#000"><img src="${u}" alt="" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(22px) brightness(.7);transform:scale(1.2)"><img src="${u}" alt="${s.n}" onload="this.style.objectFit=this.naturalWidth/this.naturalHeight>1.3?'cover':'contain'" style="position:relative;width:100%;height:100%;object-fit:contain;display:block"></span>`;
};
const stars=n=>'★'.repeat(n)+'☆'.repeat(5-n);

/* ---------- ZBULIMI I PAJISJES: TELEFON OSE KOMPJUTER ---------- */
function dev(){
 const m=matchMedia('(max-width:760px)').matches||(/Android|iPhone|iPod|Mobile/i.test(navigator.userAgent)&&innerWidth<1000);
 document.documentElement.dataset.device=m?'mobile':'desktop';
 $('#devbadge').textContent=m?'Pamja: telefon':'Pamja: kompjuter';
}
addEventListener('resize',dev);dev();

/* ---------- FAQJA 1: KREU ---------- */
function list(){
 const q=$('#q').value;
 $('#list').innerHTML=S.map((s,i)=>({s,i})).filter(o=>!q||o.s.c===q).map(({s,i})=>`<button class="card" data-i="${i}"><span class="ph">${pic(s,0)}</span><span class="in" style="display:block"><b>${s.n}</b><br><span class="mut">${s.c}</span><br><span class="rate">${s.r}</span> <span class="mut">${s.k} vlerësime</span><br><span class="price">€${s.p}</span> <span class="mut">/ natë</span></span></button>`).join('')||'<p class="mut">Nuk u gjet asnjë vend për këtë qytet.</p>';
 document.querySelectorAll('.card').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;si=0;location.hash='detaje'});
}
$('#q').innerHTML+=[...new Set(S.map(s=>s.c))].map(c=>`<option>${c}</option>`).join('');
$('#go').onclick=()=>{dates={ci:$('#ci').value,co:$('#co').value};list()};

/* ---------- FAQJA 2: DETAJET + SLIDESHOW ---------- */
function detail(){
 const s=S[cur],N=s.img?s.img.length:4;
 clearInterval(timer);
 $('#det').innerHTML=`<div class="slider" id="sl"><div class="track" id="tr">${Array.from({length:N},(_,v)=>`<div>${pic(s,v)}</div>`).join('')}</div><button class="arr l" aria-label="Foto e mëparshme">‹</button><button class="arr r" aria-label="Foto tjetër">›</button><div class="dots" id="dt">${Array.from({length:N},(_,v)=>`<button aria-label="Foto ${v+1}"></button>`).join('')}</div></div>
 <div class="cols"><div>
  <h1 style="margin-top:18px">${s.n}</h1>
  <p class="mut">${s.c} · <span class="rate">${s.r}</span> Shkëlqyeshëm · ${s.k} vlerësime</p>
  <p>${s.d}</p>
  <div class="tags">${s.a.map(a=>`<span>${a}</span>`).join('')}</div>
  <div class="box" style="margin-top:14px"><h3>Vlerësimet</h3>${cats.map((c,i)=>{const v=(s.r-0.3+i*0.2).toFixed(1);return`<div class="bar"><span>${c}</span><i><b style="width:${v*10}%"></b></i><b>${v}</b></div>`}).join('')}</div>
  <h3 style="margin:20px 0 4px">Çfarë thonë mysafirët</h3>
  ${revs.map(r=>`<div class="rev"><b>${r[0]}</b> <span class="stars">${stars(r[2])}</span><br>${r[1]}</div>`).join('')}
 </div>
 <div class="box"><span class="price">€${s.p}</span> <span class="mut">/ natë</span><p class="mut">Anulim falas deri 48 orë para mbërritjes.</p><button class="btn big" id="toR">Rezervo tani</button></div></div>`;

 const tr=$('#tr'),dots=[...document.querySelectorAll('#dt button')];
 const go=n=>{si=(n+N)%N;tr.style.transform=`translateX(-${si*100}%)`;dots.forEach((d,i)=>d.classList.toggle('on',i===si))};
 go(si);
 $('.arr.l').onclick=()=>go(si-1);
 $('.arr.r').onclick=()=>go(si+1);
 dots.forEach((d,i)=>d.onclick=()=>go(i));

 // swipe në telefon
 let x0=null;const sl=$('#sl');
 sl.ontouchstart=e=>x0=e.touches[0].clientX;
 sl.ontouchend=e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(si+(dx<0?1:-1));x0=null};

 // ndryshim automatik çdo 4 sekonda
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>go(si+1),4000);
 sl.onmouseenter=()=>clearInterval(timer);
 $('#toR').onclick=()=>location.hash='rezervo';
}

/* ---------- FAQJA 3: REZERVIMI ---------- */
function nights(a,b){const n=(new Date(b)-new Date(a))/864e5;return n>0?n:0}
function book(){
 const s=S[cur],t=new Date(),f=d=>new Date(t.getTime()+d*864e5).toISOString().slice(0,10);
 const ci=dates.ci||f(7),co=dates.co||f(10);
 $('#rez').innerHTML=`<h1 style="margin:20px 0">Rezervo ${s.n}</h1><div class="cols"><form id="f" class="box">
 <label for="a">Mbërritja</label><input type="date" id="a" value="${ci}" required>
 <label for="b">Nisja</label><input type="date" id="b" value="${co}" required>
 <label for="g">Mysafirë</label><select id="g">${[1,2,3,4,5].map(n=>`<option>${n}</option>`).join('')}</select>
 <label for="nm">Emri i plotë</label><input id="nm" required autocomplete="name">
 <label for="em">Email</label><input id="em" type="email" required autocomplete="email">
 <button class="btn big">Konfirmo rezervimin</button><p class="mut" id="er" role="alert"></p></form>
 <div class="box sum" id="sm"></div></div>`;

 const up=()=>{
  const n=nights($('#a').value,$('#b').value),sub=n*s.p,fee=Math.round(sub*.05);
  $('#sm').innerHTML=`<h3>${s.n}</h3><p class="mut">${s.c}</p><div><span>€${s.p} × ${n} net</span><span>€${sub}</span></div><div><span>Tarifa e shërbimit</span><span>€${fee}</span></div><hr style="border:0;border-top:1px solid var(--line)"><div><b>Totali</b><b class="price">€${sub+fee}</b></div>`;
  return n;
 };
 up();
 $('#a').onchange=$('#b').onchange=up;

 $('#f').onsubmit=e=>{
  e.preventDefault();
  if(!up()){$('#er').textContent='Data e nisjes duhet të jetë pas mbërritjes.';return}
  $('#rez').innerHTML=`<div class="box ok"><h2>Rezervimi u konfirmua</h2><p>Faleminderit, ${$('#nm').value}. Konfirmimin e dërguam te ${$('#em').value}.</p><p class="mut">Kodi: PK-${Math.floor(10000+Math.random()*89999)}</p><button class="btn" onclick="location.hash='kreu'">Kthehu te kreu</button></div>`;
 };
}

/* ---------- NAVIGIMI NDËRMJET 3 FAQEVE ---------- */
function route(){
 const p=['kreu','detaje','rezervo'].includes(location.hash.slice(1))?location.hash.slice(1):'kreu';
 document.querySelectorAll('section.page').forEach(e=>e.classList.toggle('on',e.id==='p-'+p));
 document.querySelectorAll('[data-p]').forEach(a=>a.classList.toggle('on',a.dataset.p===p));
 if(p!=='detaje')clearInterval(timer);
 if(p==='kreu')list();
 if(p==='detaje')detail();
 if(p==='rezervo')book();
 scrollTo(0,0);
}
addEventListener('hashchange',route);
route();