const {useState,useEffect,useRef}=React;
const html=htm.bind(React.createElement);
/* Chemins des images : même dossier que index.html */
const URL_={logo:"logo.png",front:"front.jpg",fraise:"fraise.jpg",lotus:"lotus.jpg",pista:"pista.jpg",trio:"trio.jpg",pancake:"pancake.jpg",fruits:"fruits.jpg",trays:"trays.jpg",orange:"orange.jpg",diabolo:"diabolo.jpg"};
const HERO={backgroundImage:"url("+URL_.front+")"};
const MAPS="https://maps.app.goo.gl/Z13DSxhkeiVGJ7Bq8",IG="https://www.instagram.com/squar_coffee?jplx=MXAxYWxxY2I3M3pjNg==";
const MENU=[
 ["fraise","d","Cheesecake Fraise","تشيز كيك الفراولة","Mousse onctueuse et nappage fraise sur lit de biscuit.","موس ناعم بطبقة فراولة على قاعدة بسكويت."],
 ["lotus","d","Cheesecake Lotus","تشيز كيك لوتس","Crème douce parfumée au biscuit Lotus.","كريمة ناعمة بنكهة بسكويت لوتس."],
 ["pista","d","Cheesecake Pistache","تشيز كيك الفستق","Crème de pistache, éclats de pistaches entières.","كريمة الفستق مع حبات فستق كاملة."],
 ["pancake","d","Pancakes","بان كيك","Chocolat, banane, fraise et biscuit sur pile moelleuse.","شوكولاتة وموز وفراولة وبسكويت فوق طبقات طرية."],
 ["fruits","d","Assiette de fruits","طبق الفواكه","Pastèque, fraises, banane, orange et menthe fraîche.","بطيخ وفراولة وموز وبرتقال ونعناع طازج."],
 ["orange","b","Jus d’orange","عصير البرتقال","Servi bien frais, avec sa tranche d’orange.","يُقدَّم بارداً مع شريحة برتقال."],
 ["diabolo","b","Diabolo","ديابولو","Citron, menthe et glaçons, pour une pause fraîcheur.","ليمون ونعناع وثلج لاستراحة منعشة."]
];
const GAL=["front","trays","pancake","fruits","orange","diabolo","lotus","pista"];
const PHONE="0552564675",PHONE_FMT="0552 56 46 75";
const EVENTS=[
 ["fraise","Rendez-vous romantique","موعد رومانسي","Une table pour deux, dans un cadre calme et soigné.","طاولة لشخصين في أجواء هادئة وأنيقة."],
 ["trays","Réunion de famille","تجمع عائلي","Réunissez toute la famille autour de desserts et de boissons.","اجمعوا العائلة حول الحلويات والمشروبات."],
 ["diabolo","Soirée entre amis","سهرة مع الأصدقاء","Retrouvez vos amis, nous sommes ouverts 24h/24.","التقِ بأصدقائك، نحن مفتوحون 24 ساعة."],
 ["trio","Anniversaire","عيد ميلاد","Fêtez votre anniversaire avec nos cheesecakes et nos desserts.","احتفل بعيد ميلادك مع التشيز كيك والحلويات."]
];
const NAV=[["top","n0"],["menu","n1"],["reservation","n5"],["galerie","n2"],["avis","n3"],["contact","n4"]];
const T={
fr:{n0:"Accueil",n1:"Menu",n2:"Galerie",n3:"Avis",n4:"Contact",n5:"Réserver",go:"Itinéraire",lang:"العربية",
 open:"Ouvert 24h/24, 7j/7",h1a:"Square",h1b:"Coffee",
 sub:"Café, desserts et boissons fraîches à Draâ El Mizan. Un cadre soigné, entre amis ou en famille.",
 c1:"Découvrir le menu",s1:"avis Google",s2:"Ouvert",s3:"Tizi Ouzou",
 menuT:"Au menu",menuP:"Quelques-unes de nos créations. Faites glisser pour tout voir.",all:"Tout",des:"Desserts",bev:"Boissons",
 fT:"Trois cheesecakes, trois caractères",fP:"Fraise, lotus ou pistache : choisissez votre part, ou goûtez les trois.",
 k:["Milkshake","Crêpes","Cadre soigné","Personnel chaleureux","Propreté"],
 gT:"En images",gP:"Nos plats, nos boissons et notre façade éclairée.",
 rT:"Ce que disent nos clients",rS:"75 avis sur Google Maps",rQ:"Mohamed Redha Taileb · 5/5 · Google Maps — « Le lieu est beau et convient aux familles et aux amis. »",
 cT:"Nous trouver",aL:"Adresse",aV:"Draâ El Mizan, Tizi Ouzou (N25)",hL:"Horaires",hV:"Ouvert 24h/24, 7j/7",iL:"Instagram",c3:"Ouvrir dans Google Maps",rights:"Tous droits réservés",resT:"Réservez votre moment",resP:"Une occasion à fêter ? Appelez-nous pour réserver votre table.",resN:"Précisez la date, l’heure et le nombre de personnes.",pL:"Téléphone"},
ar:{n0:"الرئيسية",n1:"القائمة",n2:"الصور",n3:"الآراء",n4:"اتصل بنا",n5:"احجز",go:"الاتجاهات",lang:"Français",
 open:"مفتوح 24 ساعة، 7 أيام في الأسبوع",h1a:"سكوير",h1b:"كوفي",
 sub:"قهوة وحلويات ومشروبات منعشة في ذراع الميزان. أجواء راقية للأصدقاء والعائلة.",
 c1:"اكتشف القائمة",s1:"تقييم على جوجل",s2:"مفتوح",s3:"تيزي وزو",
 menuT:"القائمة",menuP:"بعض من إبداعاتنا. اسحب لترى المزيد.",all:"الكل",des:"حلويات",bev:"مشروبات",
 fT:"ثلاث تشيز كيك، ثلاث نكهات",fP:"فراولة أو لوتس أو فستق: اختر قطعتك، أو جرّب الثلاث.",
 k:["ميلك شيك","كريب","مكان أنيق","طاقم لطيف","نظافة"],
 gT:"صور المكان",gP:"أطباقنا ومشروباتنا وواجهتنا المضيئة.",
 rT:"آراء زبائننا",rS:"75 تقييماً على خرائط جوجل",rQ:"Mohamed Redha Taileb · 5/5 · خرائط جوجل",
 cT:"موقعنا",aL:"العنوان",aV:"ذراع الميزان، تيزي وزو (الطريق الوطني 25)",hL:"أوقات العمل",hV:"مفتوح 24 ساعة، 7 أيام في الأسبوع",iL:"إنستغرام",c3:"افتح في خرائط جوجل",rights:"جميع الحقوق محفوظة",resT:"احجز لحظتك",resP:"مناسبة تريد الاحتفال بها؟ اتصل بنا لحجز طاولتك.",resN:"حدّد التاريخ والوقت وعدد الأشخاص.",pL:"الهاتف"}
};
const P={pin:"M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z",
 clock:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.4l3.8 2.3-.8 1.3L11 13V7h2z",
 ig:"M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z",
 x:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
 fb:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
 phone:"M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",r:"M9 4l8 8-8 8",up:"M12 19V5M5 12l7-7 7 7"};
const Ico=({n,stroke})=>html`<svg viewBox="0 0 24 24" aria-hidden="true" fill=${stroke?"none":"currentColor"} stroke=${stroke?"currentColor":"none"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d=${P[n]}/></svg>`;
function useIn(th){const r=useRef(),[v,s]=useState(false);
 useEffect(()=>{const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){s(true);o.disconnect()}},{threshold:th||.12});o.observe(r.current);return()=>o.disconnect()},[]);return[r,v]}
function Rv({className="",delay=0,children}){const[r,v]=useIn();return html`<div ref=${r} className=${"rv "+(v?"in ":"")+className} style=${{transitionDelay:delay+"ms"}}>${children}</div>`}
function Count({to}){const[r,v]=useIn(.6),[n,s]=useState(0);
 useEffect(()=>{if(!v)return;if(matchMedia("(prefers-reduced-motion:reduce)").matches){s(to);return}
  let t0;const f=t=>{t0=t0||t;const p=Math.min((t-t0)/1400,1);s(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)},[v]);
 return html`<span ref=${r}>${n.toFixed(1)}</span>`}
function Nav({t,active,sc,open,setOpen,toggle}){
 return html`<header className=${"nav"+(sc&&!open?" s":"")}><div className="wrap in">
  <a className="logo" href="#top" onClick=${()=>setOpen(false)}><img src=${URL_.logo} alt=""/>Square Coffee</a>
  <nav className="links" aria-label="Sections">${NAV.map(([id,k])=>html`<a key=${id} href=${"#"+id} className=${active===id?"on":""} aria-current=${active===id?"true":undefined}>${t[k]}</a>`)}</nav>
  <div className="tools">
   <button className="lang" type="button" onClick=${toggle} aria-label="Changer de langue / تغيير اللغة">${t.lang}</button>
   <a className="btn p sm cta" href=${MAPS} target="_blank" rel="noopener">${t.go}</a>
   <button className=${"burger"+(open?" on":"")} type="button" aria-label="Menu" aria-expanded=${open} onClick=${()=>setOpen(!open)}><i></i><i></i></button>
  </div></div></header>
  <div className=${"ov"+(open?" on":"")} aria-hidden=${!open}>${NAV.map(([id,k],i)=>html`<a key=${id} href=${"#"+id} tabIndex=${open?0:-1} className=${active===id?"on":""} style=${{transitionDelay:(open?80+i*60:0)+"ms"}} onClick=${()=>setOpen(false)}>${t[k]}</a>`)}</div>`}
function Hero({t}){
 return html`<div className="hero" id="top"><div className="bg" style=${HERO}></div><div className="beams"></div>
  <div className="wrap">
   <div className="badge"><i className="dot"></i>${t.open}</div>
   <h1><span><b>${t.h1a}</b></span><span><b>${t.h1b}</b></span></h1>
   <p className="sub">${t.sub}</p>
   <div className="btns"><a className="btn p" href="#menu">${t.c1}</a><a className="btn s" href=${MAPS} target="_blank" rel="noopener">${t.go}</a></div>
   <div className="stats"><div className="stat"><b>3.6 ★</b><span>75 ${t.s1}</span></div><div className="stat"><b>24/7</b><span>${t.s2}</span></div><div className="stat"><b>Draâ El Mizan</b><span>${t.s3}</span></div></div>
  </div></div>`}
function Menu({t,L}){
 const[cat,setCat]=useState("all"),rail=useRef(),i=L==="ar"?3:2;
 const list=MENU.filter(m=>cat==="all"||m[1]===cat);
 const go=d=>rail.current.scrollBy({left:d*340*(L==="ar"?-1:1),behavior:"smooth"});
 return html`<section id="menu"><div className="wrap">
  <${Rv}><h2>${t.menuT}</h2><p className="lead">${t.menuP}</p>
  <div className="bar2"><div className="tabs" role="tablist">${[["all",t.all],["d",t.des],["b",t.bev]].map(([k,l])=>html`<button key=${k} role="tab" aria-selected=${cat===k} className=${"tab"+(cat===k?" on":"")} onClick=${()=>setCat(k)}>${l}</button>`)}</div>
  <div className="arr"><button type="button" aria-label="←" onClick=${()=>go(-1)} style=${{transform:"scaleX(-1)"}}><${Ico} n="r" stroke=${1}/></button><button type="button" aria-label="→" onClick=${()=>go(1)}><${Ico} n="r" stroke=${1}/></button></div></div>
  <div className="rail" ref=${rail} key=${cat}>${list.map((m,n)=>html`<article className="item" key=${m[0]} style=${{animationDelay:n*70+"ms"}}><div className="ph"><img src=${URL_[m[0]]} alt=${m[2]} loading="lazy"/></div><div className="t"><h3>${m[i]}</h3><p>${m[i+2]}</p></div></article>`)}</div><//></div></section>`}
function Gallery({t}){
 const[o,setO]=useState(-1);
 useEffect(()=>{if(o<0)return;document.body.classList.add("lock");
  const k=e=>{if(e.key==="Escape")setO(-1);if(e.key==="ArrowRight")setO(x=>(x+1)%GAL.length);if(e.key==="ArrowLeft")setO(x=>(x+GAL.length-1)%GAL.length)};
  addEventListener("keydown",k);return()=>{removeEventListener("keydown",k);document.body.classList.remove("lock")}},[o]);
 return html`<section id="galerie"><div className="wrap"><${Rv}><h2>${t.gT}</h2><p className="lead">${t.gP}</p>
  <div className="gal">${GAL.map((k,n)=>html`<img key=${k} src=${URL_[k]} alt="Square Coffee" loading="lazy" onClick=${()=>setO(n)}/>`)}</div><//></div>
  ${o>=0&&html`<div className="lb" role="dialog" aria-modal="true" onClick=${()=>setO(-1)}><img src=${URL_[GAL[o]]} alt="" onClick=${e=>e.stopPropagation()}/>
   <button className="x" aria-label="Close" onClick=${()=>setO(-1)}>✕</button>
   <button className="pv" aria-label="Previous" onClick=${e=>{e.stopPropagation();setO((o+GAL.length-1)%GAL.length)}}>‹</button>
   <button className="nx" aria-label="Next" onClick=${e=>{e.stopPropagation();setO((o+1)%GAL.length)}}>›</button></div>`}</section>`}
function Contact({t}){
 return html`<section id="contact"><div className="wrap"><${Rv}><h2>${t.cT}</h2><div className="two" style=${{marginTop:30}}>
  <div className="cards">
   <div className="cc"><${Ico} n="pin"/><div><small>${t.aL}</small><b>${t.aV}</b></div></div>
   <div className="cc"><${Ico} n="clock"/><div><small>${t.hL}</small><b>${t.hV}</b></div></div>
   <a className="cc" href=${"tel:"+PHONE}><${Ico} n="phone"/><div><small>${t.pL}</small><b dir="ltr">${PHONE_FMT}</b></div></a>
   <a className="cc" href=${IG} target="_blank" rel="noopener"><${Ico} n="ig"/><div><small>${t.iL}</small><b dir="ltr">@squar_coffee</b></div></a>
  </div>
  <div className="sq"><div><img src=${URL_.logo} alt="Square Coffee"/><a className="btn p" href=${MAPS} target="_blank" rel="noopener">${t.c3}</a></div></div>
 </div><//></div></section>`}
function Reserve({t,L}){
 const i=L==="ar"?2:1;
 return html`<section id="reservation"><div className="wrap"><${Rv}><h2>${t.resT}</h2><p className="lead">${t.resP}</p>
  <div className="evs">${EVENTS.map(e=>html`<article className="ev" key=${e[0]}><img src=${URL_[e[0]]} alt="" loading="lazy"/><div><h3>${e[i]}</h3><p>${e[i+2]}</p><a className="btn p sm" href=${"tel:"+PHONE}>${t.n5}</a></div></article>`)}</div>
  <div className="note"><span>${t.resN}</span><a className="btn s sm" href=${"tel:"+PHONE} dir="ltr">${PHONE_FMT}</a></div><//></div></section>`}
function App(){
 const[L,setL]=useState((navigator.language||"").startsWith("ar")?"ar":"fr"),[open,setOpen]=useState(false),[active,setActive]=useState("top"),[sc,setSc]=useState(false),[tp,setTp]=useState(false),t=T[L];
 useEffect(()=>{document.documentElement.lang=L;document.documentElement.dir=L==="ar"?"rtl":"ltr"},[L]);
 useEffect(()=>{document.body.classList.toggle("lock",open);const k=e=>{if(e.key==="Escape")setOpen(false)};addEventListener("keydown",k);return()=>removeEventListener("keydown",k)},[open]);
 useEffect(()=>{let q=false;const st=document.documentElement.style;
  const f=()=>{q=false;const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;st.setProperty("--y",y);st.setProperty("--p",h>0?y/h:0);setSc(y>40);setTp(y>700)};
  const s=()=>{if(!q){q=true;requestAnimationFrame(f)}};addEventListener("scroll",s,{passive:true});f();return()=>removeEventListener("scroll",s)},[]);
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:"-45% 0px -50% 0px"});
  NAV.forEach(([id])=>{const e=document.getElementById(id);e&&o.observe(e)});return()=>o.disconnect()},[]);
 const w=MENU.map(m=>m[L==="ar"?3:2]),mq=w.concat(w,w,w);
 const soc=[["https://www.instagram.com/zirl.ex?avpt=MXkwcnR6aGZtcWkxcg==","ig","Instagram zirlex"],["https://x.com/Zirlexxx","x","X zirlex"],["https://www.facebook.com/share/1CukK26ADf/","fb","Facebook zirlex"]];
 return html`<${Nav} t=${t} active=${active} sc=${sc} open=${open} setOpen=${setOpen} toggle=${()=>setL(L==="fr"?"ar":"fr")}/>
 <main><${Hero} t=${t}/>
 <div className="mq" aria-hidden="true"><div>${mq.map((x,i)=>html`<span key=${i}>${x}</span>`)}</div></div>
 <${Menu} t=${t} L=${L}/>
 <section className="feat"><div className="wrap two"><${Rv} className="pic"><img src=${URL_.trio} alt="Cheesecakes fraise, pistache et lotus"/><//>
  <${Rv} delay=${120}><h2>${t.fT}</h2><p className="lead" style=${{marginBottom:0}}>${t.fP}</p><div className="chips">${t.k.map(x=>html`<span key=${x}>${x}</span>`)}</div><//></div></section>
 <${Reserve} t=${t} L=${L}/>
 <${Gallery} t=${t}/>
 <section id="avis" className="feat"><div className="wrap"><${Rv}><h2>${t.rT}</h2>
  <div className="rate"><div className="big"><${Count} to=${3.6}/></div><div><div className="stars">★★★★☆</div><p style=${{margin:"6px 0 0",color:"var(--mute)"}}>${t.rS}</p></div></div>
  <div className="quote"><div className="stars">★★★★★</div><q lang="ar" dir="rtl">المكان جميل و مناسب للعائلة و الأصدقاء</q><small>${t.rQ}</small></div><//></div></section>
 <${Contact} t=${t}/></main>
 <footer><div className="wrap"><div className="ft"><a className="logo" href="#top"><img src=${URL_.logo} alt=""/>Square Coffee</a>
  <nav>${NAV.slice(1).map(([id,k])=>html`<a key=${id} href=${"#"+id}>${t[k]}</a>`)}</nav></div>
  <div className="by" style=${{letterSpacing:0}}>© 2026 Square Coffee · Draâ El Mizan · ${t.rights}</div>
  <div className="by">by zirlex</div><div className="soc">${soc.map(([h,n,a])=>html`<a key=${n} href=${h} target="_blank" rel="noopener" aria-label=${a}><${Ico} n=${n}/></a>`)}</div></div></footer>
 <button className=${"top"+(tp?" on":"")} type="button" aria-label="Top" onClick=${()=>scrollTo({top:0,behavior:"smooth"})}><${Ico} n="up" stroke=${1}/></button>`}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App}/>`);
