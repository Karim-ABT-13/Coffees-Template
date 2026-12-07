
const {useState,useEffect,useRef}=React;
gsap.registerPlugin(ScrollTrigger);

const RM=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function useGsap(fn,deps){
 useEffect(()=>{
  const c=gsap.context(fn);
  return()=>c.revert();
 },deps||[])
}
const html=htm.bind(React.createElement);

/* Chemins des images : même dossier que index.html */
const URL_={
 logo:"logo.png",
 front:"front.jpg",
 fraise:"fraise.jpg",
 lotus:"lotus.jpg",
 pista:"pista.jpg",
 trio:"trio.jpg",
 pancake:"pancake.jpg",
 fruits:"fruits.jpg",
 trays:"trays.jpg",
 orange:"orange.jpg",
 diabolo:"diabolo.jpg"
};

const HERO={backgroundImage:"url("+URL_.front+")"};
const MAPS="https://maps.app.goo.gl/Z13DSxhkeiVGJ7Bq8";
const IG="https://www.instagram.com/squar_coffee?jplx=MXAxYWxxY2I3M3pjNg==";

const MENU=[
 ["fraise","d","Cheesecake Fraise","تشيز كيك الفراولة","Mousse onctueuse et nappage fraise sur lit de biscuit.","موس ناعم بطبقة فراولة على قاعدة بسكويت."],
 ["lotus","d","Cheesecake Lotus","تشيز كيك لوتس","Crème douce parfumée au biscuit Lotus.","كريمة ناعمة بنكهة بسكويت لوتس."],
 ["pista","d","Cheesecake Pistache","تشيز كيك الفستق","Crème de pistache, éclats de pistaches entières.","كريمة الفستق مع حبات فستق كاملة.","400 DA"],
 ["pancake","d","Pancakes","بان كيك","Chocolat, banane, fraise et biscuit sur pile moelleuse.","شوكولاتة وموز وفراولة وبسكويت فوق طبقات طرية."],
 ["fruits","d","Assiette de fruits","طبق الفواكه","Pastèque, fraises, banane, orange et menthe fraîche.","بطيخ وفراولة وموز وبرتقال ونعناع طازج."],
 ["orange","b","Jus d’orange","عصير البرتقال","Servi bien frais, avec sa tranche d’orange.","يُقدَّم بارداً مع شريحة برتقال."],
 ["diabolo","b","Diabolo","ديابولو","Citron, menthe et glaçons, pour une pause fraîcheur.","ليمون ونعناع وثلج لاستراحة منعشة."]
];

const HS=["front","pancake","trio","orange"];
const GAL=["front","trays","pancake","fruits","orange","diabolo","lotus","pista"];

const PHONE="0552564675";
const PHONE_FMT="0552 56 46 75";

const EVENTS=[
 ["fraise","Rendez-vous romantique","موعد رومانسي","Tables d’angle intimes, dans un cadre calme, pour un moment à deux.","طاولات ركنية هادئة للحظات خاصة لشخصين."],
 ["trays","Réunion de famille","تجمع عائلي","Jusqu’à 40 personnes dans notre espace, autour de desserts et de boissons.","حتى 40 شخصاً في فضائنا حول الحلويات والمشروبات."],
 ["diabolo","Soirée entre amis","سهرة مع الأصدقاء","Retrouvez vos amis, nous sommes ouverts 24h/24.","التقِ بأصدقائك، نحن مفتوحون 24 ساعة."],
 ["trio","Anniversaire","عيد ميلاد","Gâteaux personnalisés et desserts pour fêter votre anniversaire.","كعك مخصص وحلويات للاحتفال بعيد ميلادك."]
];

const NAV=[
 ["top","n0"],
 ["menu","n1"],
 ["reservation","n5"],
 ["galerie","n2"],
 ["avis","n3"],
 ["contact","n4"]
];

const T={
 fr:{
  n0:"Accueil",n1:"Menu",n2:"Galerie",n3:"Avis",n4:"Contact",n5:"Réserver",
  go:"Itinéraire",lang:"العربية",
  open:"Ouvert 24h/24, 7j/7",
  h1a:"Square",h1b:"Coffee",
  sub:"Café, desserts et boissons fraîches à Draâ El Mizan. Un cadre soigné, entre amis ou en famille.",
  c1:"Découvrir le menu",s1:"avis Google",s2:"Ouvert",s3:"Tizi Ouzou",
  menuT:"Au menu",menuP:"Quelques-unes de nos créations. Faites glisser pour tout voir.",
  all:"Tout",des:"Desserts",bev:"Boissons",
  fT:"Trois cheesecakes, trois caractères",
  fP:"Fraise, lotus ou pistache : choisissez votre part, ou goûtez les trois.",
  k:["Milkshake","Crêpes","Cadre soigné","Personnel chaleureux","Propreté"],
  gT:"En images",gP:"Nos plats, nos boissons et notre façade éclairée.",
  rT:"Ce que disent nos clients",rS:"75 avis sur Google Maps",
  rQ:"Mohamed Redha Taileb · 5/5 · Google Maps — « Le lieu est beau et convient aux familles et aux amis. »",
  cT:"Nous trouver",aL:"Adresse",aV:"Draâ El Mizan, Tizi Ouzou (N25)",
  hL:"Horaires",hV:"Ouvert 24h/24, 7j/7",iL:"Instagram",
  c3:"Ouvrir dans Google Maps",rights:"Tous droits réservés",
  resT:"Réservez votre moment",
  resP:"Une occasion à fêter ? Appelez-nous pour réserver votre table.",
  resN:"Précisez la date, l’heure et le nombre de personnes.",
  pL:"Téléphone",call:"Appeler",rev:"Donner votre avis",
  showMap:"Afficher la carte",mapNote:"Charge Google Maps"
 },

 ar:{
  n0:"الرئيسية",n1:"القائمة",n2:"الصور",n3:"الآراء",n4:"اتصل بنا",n5:"احجز",
  go:"الاتجاهات",lang:"Français",
  open:"مفتوح 24 ساعة، 7 أيام في الأسبوع",
  h1a:"سكوير",h1b:"كوفي",
  sub:"قهوة وحلويات ومشروبات منعشة في ذراع الميزان. أجواء راقية للأصدقاء والعائلة.",
  c1:"اكتشف القائمة",s1:"تقييم على جوجل",s2:"مفتوح",s3:"تيزي وزو",
  menuT:"القائمة",menuP:"بعض من إبداعاتنا. اسحب لترى المزيد.",
  all:"الكل",des:"حلويات",bev:"مشروبات",
  fT:"ثلاث تشيز كيك، ثلاث نكهات",
  fP:"فراولة أو لوتس أو فستق: اختر قطعتك، أو جرّب الثلاث.",
  k:["ميلك شيك","كريب","مكان أنيق","طاقم لطيف","نظافة"],
  gT:"صور المكان",gP:"أطباقنا ومشروباتنا وواجهتنا المضيئة.",
  rT:"آراء زبائننا",rS:"75 تقييماً على خرائط جوجل",
  rQ:"Mohamed Redha Taileb · 5/5 · خرائط جوجل",
  cT:"موقعنا",aL:"العنوان",
  aV:"ذراع الميزان، تيزي وزو (الطريق الوطني 25)",
  hL:"أوقات العمل",hV:"مفتوح 24 ساعة، 7 أيام في الأسبوع",
  iL:"إنستغرام",c3:"افتح في خرائط جوجل",
  rights:"جميع الحقوق محفوظة",
  resT:"احجز لحظتك",
  resP:"مناسبة تريد الاحتفال بها؟ اتصل بنا لحجز طاولتك.",
  resN:"حدّد التاريخ والوقت وعدد الأشخاص.",
  pL:"الهاتف",call:"اتصل",rev:"أضف تقييمك",
  showMap:"عرض الخريطة",mapNote:"تحميل خرائط جوجل"
 }
};

const P={
 pin:"M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z",
 clock:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.4l3.8 2.3-.8 1.3L11 13V7h2z",
 ig:"M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z",
 x:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
 fb:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
 mail:"M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z",
 tt:"M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6a2.6 2.6 0 0 1 3.55-2.42V9.7a5.7 5.7 0 0 0-.96-.08A5.7 5.7 0 0 0 4.1 15.3 5.7 5.7 0 0 0 9.8 21a5.7 5.7 0 0 0 5.7-5.7V9.1a7.4 7.4 0 0 0 4.3 1.38V7.4a4.3 4.3 0 0 1-3.2-1.58z",
 phone:"M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
 r:"M9 4l8 8-8 8",
 up:"M12 19V5M5 12l7-7 7 7"
};

const Ico=({n,stroke})=>html`
 <svg viewBox="0 0 24 24" aria-hidden="true"
  fill=${stroke?"none":"currentColor"}
  stroke=${stroke?"currentColor":"none"}
  strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
  <path d=${P[n]}/>
 </svg>
`;

function Rv({className="",delay=0,children}){
 const r=useRef();

 useGsap(()=>{
  if(RM()){
   gsap.set(r.current,{opacity:1,y:0});
   return;
  }

  gsap.fromTo(r.current,
   {opacity:0,y:40},
   {
    opacity:1,y:0,duration:1,
    delay:delay/1000,ease:"power3.out",
    scrollTrigger:{
     trigger:r.current,
     start:"clamp(top 88%)",
     once:true
    }
   }
  );
 },[]);

 return html`<div ref=${r} className=${"rv "+className}>${children}</div>`
}

function Count({to}){
 const r=useRef();

 useGsap(()=>{
  const o={v:RM()?to:0};
  r.current.textContent=o.v.toFixed(1);

  if(RM())return;

  ScrollTrigger.create({
   trigger:r.current,
   start:"clamp(top 85%)",
   once:true,
   onEnter:()=>{
    gsap.to(o,{
     v:to,duration:1.6,ease:"power3.out",
     onUpdate:()=>{
      r.current.textContent=o.v.toFixed(1)
     }
    })
   }
  });
 },[]);

 return html`<span ref=${r}>0.0</span>`
}

class EB extends React.Component{
 constructor(p){
  super(p);
  this.state={e:0}
 }

 static getDerivedStateFromError(){
  return{e:1}
 }

 render(){
  return this.state.e
   ?html`<div className="fail"><p>Une erreur est survenue. Rechargez la page.<br/>حدث خطأ، أعد تحميل الصفحة.</p></div>`
   :this.props.children
 }
}

function Nav({t,active,sc,hide,open,setOpen,toggle}){
 return html`
  <header className=${"nav"+(sc&&!open?" s":"")+(hide&&!open?" h":"")}>
   <div className="wrap in">
    <a className="logo" href="#top" onClick=${()=>setOpen(false)}>
     <img src=${URL_.logo} alt=""/>Square Coffee
    </a>

    <nav className="links" aria-label="Sections">
     ${NAV.map(([id,k])=>html`
      <a key=${id} href=${"#"+id}
       className=${active===id?"on":""}
       aria-current=${active===id?"true":undefined}>
       ${t[k]}
      </a>
     `)}
    </nav>

    <div className="tools">
     <button className="lang" type="button" onClick=${toggle}
      aria-label="Changer de langue / تغيير اللغة">
      ${t.lang}
     </button>

     <a className="btn p sm cta" href=${MAPS}
      target="_blank" rel="noopener">${t.go}</a>

     <button className=${"burger"+(open?" on":"")}
      type="button" aria-label="Menu" aria-expanded=${open}
      onClick=${()=>setOpen(!open)}>
      <i></i><i></i>
     </button>
    </div>
   </div>
  </header>

  <div className=${"ov"+(open?" on":"")} aria-hidden=${!open}>
   ${NAV.map(([id,k],i)=>html`
    <a key=${id} href=${"#"+id}
     tabIndex=${open?0:-1}
     className=${active===id?"on":""}
     style=${{transitionDelay:(open?80+i*60:0)+"ms"}}
     onClick=${()=>setOpen(false)}>
     ${t[k]}
    </a>
   `)}
  </div>
 `
}

function Hero({t}){
 return html`
  <div className="hero" id="top">
   <div className="bg">
    ${HS.map(k=>html`
     <i key=${k} style=${{backgroundImage:"url("+URL_[k]+")"}}></i>
    `)}
   </div>

   <div className="beams"></div>

   <div className="wrap">
    <div className="badge"><i className="dot"></i>${t.open}</div>

    <h1>
     <span><b>${t.h1a}</b></span>
     <span><b>${t.h1b}</b></span>
    </h1>

    <p className="sub">${t.sub}</p>

    <div className="btns">
     <a className="btn p" href="#menu">${t.c1}</a>
     <a className="btn s" href=${MAPS} target="_blank" rel="noopener">${t.go}</a>
    </div>

    <div className="stats">
     <div className="stat"><b>3.6 ★</b><span>75 ${t.s1}</span></div>
     <div className="stat"><b>24/7</b><span>${t.s2}</span></div>
     <div className="stat"><b>Draâ El Mizan</b><span>${t.s3}</span></div>
    </div>
   </div>

   <a className="cue" href="#menu" aria-label="Scroll"><span></span></a>
  </div>
 `
}

/* =========================================
   CINEMATIC COFFEE SCENE
   ========================================= */

function CoffeeScene({L}){
 const root=useRef(null);

 useGsap(()=>{
  const section=root.current;

  if(!section||RM())return;

  const q=gsap.utils.selector(section);

  const tl=gsap.timeline({
   scrollTrigger:{
    trigger:section,
    start:"top top",
    end:"bottom bottom",
    pin:section.querySelector(".coffee-stage"),
    scrub:1,
    anticipatePin:1
   }
  });

  /* دخول الفنجان */
  tl.fromTo(q(".cup-world"),
   {scale:.75,rotateY:-15,y:40},
   {scale:1,rotateY:0,y:0,duration:1}
  );

  /* تفكك أجزاء الفنجان */
  tl.to(q(".cup-body"),{
   y:100,x:-65,rotate:-15,duration:1
  },1.1);

  tl.to(q(".cup-handle"),{
   x:115,y:-65,rotate:65,duration:1
  },1.1);

  tl.to(q(".cup-rim"),{
   y:-120,rotate:12,duration:1
  },1.1);

  tl.to(q(".cup-coffee"),{
   y:-175,scale:1.5,rotate:20,duration:1
  },1.1);

  /* حركة حبوب القهوة */
  tl.to(q(".coffee-bean"),{
   y:(i)=>i%2===0?-150:150,
   x:(i)=>i%2===0?110:-110,
   rotate:(i)=>i%2===0?180:-180,
   duration:1
  },1.1);

  /* حركة قطرات القهوة */
  tl.to(q(".coffee-drop"),{
   y:(i)=>i%2===0?-170:170,
   x:(i)=>i%2===0?100:-100,
   scale:1.5,
   duration:1
  },1.1);

  /* إعادة تجميع الفنجان */
  tl.to(q(".cup-body"),{
   x:0,y:0,rotate:0,duration:1
  },2.6);

  tl.to(q(".cup-handle"),{
   x:0,y:0,rotate:-8,duration:1
  },2.6);

  tl.to(q(".cup-rim"),{
   y:0,rotate:0,duration:1
  },2.6);

  tl.to(q(".cup-coffee"),{
   y:0,scale:1,rotate:0,duration:1
  },2.6);

  tl.to(q(".coffee-bean,.coffee-drop"),{
   x:0,y:0,scale:1,rotate:0,duration:1
  },2.6);

  /* نهاية المشهد */
  tl.to(q(".cup-world"),{
   scale:.7,y:70,opacity:.2,duration:.7
  },4);

  tl.to(q(".coffee-intro"),{
   opacity:0,y:-30,duration:.4
  },4);

  tl.to(q(".coffee-outro"),{
   opacity:1,y:0,duration:.5
  },4.2);

 },[]);

 const ar=L==="ar";

 return html`
  <section className="coffee-scene">
   <div className="coffee-stage">

    <div className="coffee-copy">
     <div className="coffee-intro">
      <h2>${ar?"لحظة من القهوة":"A Moment of Coffee"}</h2>
      <p>${ar?"كل تفصيلة تصنع تجربة مختلفة.":"Every detail creates a different experience."}</p>
     </div>

     <div className="coffee-outro">
      <h2>${ar?"صُنعت لحظتك هنا":"Made for Your Moment"}</h2>
      <p>${ar?"اكتشف عالم Square Coffee.":"Discover the world of Square Coffee."}</p>
     </div>
    </div>

    <div className="cup-world">
     <div className="cup-shadow"></div>
     <div className="cup-handle"></div>
     <div className="cup-body"></div>
     <div className="cup-rim"></div>
     <div className="cup-coffee"></div>

     <div className="coffee-bean bean-1"></div>
     <div className="coffee-bean bean-2"></div>
     <div className="coffee-bean bean-3"></div>
     <div className="coffee-bean bean-4"></div>

     <div className="coffee-drop drop-1"></div>
     <div className="coffee-drop drop-2"></div>
     <div className="coffee-drop drop-3"></div>
    </div>

    <div className="coffee-hint">
     ${ar?"واصل التمرير لاكتشاف التجربة":"SCROLL TO EXPLORE"}
    </div>

   </div>
  </section>
 `
}

/* =========================================
   MENU
   ========================================= */

function Menu({t,L}){
 const[cat,setCat]=useState("all");
 const rail=useRef();
 const i=L==="ar"?3:2;

 const list=MENU.filter(m=>cat==="all"||m[1]===cat);

 const go=d=>rail.current.scrollBy({
  left:d*340*(L==="ar"?-1:1),
  behavior:"smooth"
 });

 return html`
  <section id="menu">
   <div className="wrap">
    <${Rv}>
     <h2>${t.menuT}</h2>
     <p className="lead">${t.menuP}</p>

     <div className="bar2">
      <div className="tabs" role="tablist">
       ${[["all",t.all],["d",t.des],["b",t.bev]].map(([k,l])=>html`
        <button key=${k} role="tab"
         aria-selected=${cat===k}
         className=${"tab"+(cat===k?" on":"")}
         onClick=${()=>setCat(k)}>
         ${l}
        </button>
       `)}
      </div>

      <div className="arr">
       <button type="button" aria-label="←"
        onClick=${()=>go(-1)}
        style=${{transform:"scaleX(-1)"}}>
        <${Ico} n="r" stroke=${1}/>
       </button>

       <button type="button" aria-label="→" onClick=${()=>go(1)}>
        <${Ico} n="r" stroke=${1}/>
       </button>
      </div>
     </div>

     <div className="rail" ref=${rail} key=${cat}>
      ${list.map((m,n)=>html`
       <article className="item" key=${m[0]}
        style=${{animationDelay:n*70+"ms"}}>
        <div className="ph">
         <img src=${URL_[m[0]]} alt=${m[2]} loading="lazy"/>
        </div>
        <div className="t">
         <div className="hd">
          <h3>${m[i]}</h3>
          ${m[6]&&html`<span className="pr">${m[6]}</span>`}
         </div>
         <p>${m[i+2]}</p>
        </div>
       </article>
      `)}
     </div>
    <//>
   </div>
  </section>
 `
}

/* =========================================
   GALLERY
   ========================================= */

function Gallery({t}){
 const[o,setO]=useState(-1);

 useEffect(()=>{
  if(o<0)return;

  document.body.classList.add("lock");

  const k=e=>{
   if(e.key==="Escape")setO(-1);
   if(e.key==="ArrowRight")setO(x=>(x+1)%GAL.length);
   if(e.key==="ArrowLeft")setO(x=>(x+GAL.length-1)%GAL.length);
  };

  addEventListener("keydown",k);

  return()=>{
   removeEventListener("keydown",k);
   document.body.classList.remove("lock");
  };
 },[o]);

 return html`
  <section id="galerie">
   <div className="wrap">
    <${Rv}>
     <h2>${t.gT}</h2>
     <p className="lead">${t.gP}</p>

     <div className="gal">
      ${GAL.map((k,n)=>html`
       <img key=${k} src=${URL_[k]} alt="Square Coffee"
        loading="lazy" onClick=${()=>setO(n)}/>
      `)}
     </div>
    <//>
   </div>

   ${o>=0&&html`
    <div className="lb" role="dialog" aria-modal="true"
     onClick=${()=>setO(-1)}>
     <img src=${URL_[GAL[o]]} alt=""
      onClick=${e=>e.stopPropagation()}/>

     <button className="x" autoFocus=${true}
      aria-label="Close" onClick=${()=>setO(-1)}>✕</button>

     <button className="pv" aria-label="Previous"
      onClick=${e=>{
       e.stopPropagation();
       setO((o+GAL.length-1)%GAL.length)
      }}>‹</button>

     <button className="nx" aria-label="Next"
      onClick=${e=>{
       e.stopPropagation();
       setO((o+1)%GAL.length)
      }}>›</button>
    </div>
   `}
  </section>
 `
}

/* =========================================
   MAP
   ========================================= */

function MapEmbed({t}){
 const[on,setOn]=useState(false);

 return html`
  <div className="map">
   ${on
    ?html`
     <iframe title="Square Coffee — Google Maps"
      referrerPolicy="no-referrer-when-downgrade"
      src="https://www.google.com/maps?q=SQUARE+COFFEE+DRA%C3%82+EL+MIZAN&output=embed">
     </iframe>
    `
    :html`
     <button type="button" className="mapph"
      onClick=${()=>setOn(true)}>
      <${Ico} n="pin"/>
      <span>${t.showMap}</span>
      <small>${t.mapNote}</small>
     </button>
    `
   }
  </div>
 `
}

/* =========================================
   CONTACT
   ========================================= */

function Contact({t}){
 return html`
  <section id="contact">
   <div className="wrap">
    <${Rv}>
     <h2>${t.cT}</h2>

     <div className="two" style=${{marginTop:30}}>
      <div className="cards">
       <div className="cc">
        <${Ico} n="pin"/>
        <div><small>${t.aL}</small><b>${t.aV}</b></div>
       </div>

       <div className="cc">
        <${Ico} n="clock"/>
        <div><small>${t.hL}</small><b>${t.hV}</b></div>
       </div>

       <a className="cc" href=${"tel:"+PHONE}>
        <${Ico} n="phone"/>
        <div><small>${t.pL}</small><b dir="ltr">${PHONE_FMT}</b></div>
       </a>

       <a className="cc" href="mailto:squarecoffeedem@gmail.com">
        <${Ico} n="mail"/>
        <div><small>Email</small><b dir="ltr">squarecoffeedem@gmail.com</b></div>
       </a>

       <a className="cc" href="https://www.tiktok.com/@square.coffee7"
        target="_blank" rel="noopener">
        <${Ico} n="tt"/>
        <div><small>TikTok</small><b dir="ltr">@square.coffee7</b></div>
       </a>

       <a className="cc" href=${IG} target="_blank" rel="noopener">
        <${Ico} n="ig"/>
        <div><small>${t.iL}</small><b dir="ltr">@squar_coffee</b></div>
       </a>
      </div>

      <div className="sq">
       <div>
        <img src=${URL_.logo} alt="Square Coffee"/>
        <a className="btn p" href=${MAPS}
         target="_blank" rel="noopener">${t.c3}</a>
       </div>
      </div>
     </div>

     <${MapEmbed} t=${t}/>
    <//>
   </div>
  </section>
 `
}

/* =========================================
   RESERVATION
   ========================================= */

function Reserve({t,L}){
 const i=L==="ar"?2:1;

 return html`
  <section id="reservation">
   <div className="wrap">
    <${Rv}>
     <h2>${t.resT}</h2>
     <p className="lead">${t.resP}</p>

     <div className="evs">
      ${EVENTS.map(e=>html`
       <article className="ev" key=${e[0]}>
        <img src=${URL_[e[0]]} alt="" loading="lazy"/>
        <div>
         <h3>${e[i]}</h3>
         <p>${e[i+2]}</p>
         <a className="btn p sm" href=${"tel:"+PHONE}>${t.n5}</a>
        </div>
       </article>
      `)}
     </div>

     <div className="note">
      <span>${t.resN}</span>
      <a className="btn s sm" href=${"tel:"+PHONE} dir="ltr">${PHONE_FMT}</a>
     </div>
    <//>
   </div>
  </section>
 `
}

/* =========================================
   CUSTOM CURSOR
   ========================================= */

function Cursor(){
 const r=useRef();

 useGsap(()=>{
  if(!matchMedia("(hover:hover) and (pointer:fine)").matches||RM())return;

  const x=gsap.quickTo(r.current,"x",{
   duration:.35,ease:"power3"
  });

  const y=gsap.quickTo(r.current,"y",{
   duration:.35,ease:"power3"
  });

  const mv=e=>{
   x(e.clientX);
   y(e.clientY);
   r.current.classList.add("on");

   r.current.classList.toggle("hv",
    !!(e.target.closest&&e.target.closest("a,button,.gal img,.item,.ev"))
   );
  };

  const lv=()=>r.current.classList.remove("on");

  addEventListener("pointermove",mv);
  document.addEventListener("mouseleave",lv);

  return()=>{
   removeEventListener("pointermove",mv);
   document.removeEventListener("mouseleave",lv);
  };
 },[]);

 return html`<div className="cur" ref=${r} aria-hidden="true"></div>`
}

/* =========================================
   MAIN APP
   ========================================= */

function App(){
 const[L,setL]=useState(()=>{
  try{
   const s=localStorage.getItem("sq-lang");
   if(s==="ar"||s==="fr")return s;
  }catch(e){}

  return(navigator.language||"").startsWith("ar")?"ar":"fr";
 });

 const[open,setOpen]=useState(false);
 const[active,setActive]=useState("top");
 const[sc,setSc]=useState(false);
 const[tp,setTp]=useState(false);
 const[hide,setHide]=useState(false);

 const t=T[L];

 useEffect(()=>{
  document.documentElement.lang=L;
  document.documentElement.dir=L==="ar"?"rtl":"ltr";

  try{
   localStorage.setItem("sq-lang",L);
  }catch(e){}

  const id=setTimeout(()=>ScrollTrigger.refresh(),150);
  return()=>clearTimeout(id);
 },[L]);

 useEffect(()=>{
  document.body.classList.toggle("lock",open);
  document.querySelector("main").inert=open;

  const k=e=>{
   if(e.key==="Escape")setOpen(false);
  };

  addEventListener("keydown",k);

  return()=>removeEventListener("keydown",k);
 },[open]);

 /* Scroll animations */
 useGsap(()=>{
  const mm=gsap.matchMedia();
  const done={v:0};

  ScrollTrigger.create({
   start:0,
   end:"max",
   onUpdate:s=>{
    const y=s.scroll();

    document.documentElement.style.setProperty("--p",s.progress);

    setSc(y>40);
    setTp(y>700);
    setHide(s.direction===1&&y>420);

    if(s.progress>.985&&!done.v){
     done.v=1;
     gsap.to(".rv,.gal img,.ev",{
      opacity:1,y:0,duration:.6,overwrite:"auto"
     });
    }
   }
  });

  NAV.forEach(([id])=>{
   const e=document.getElementById(id);

   e&&ScrollTrigger.create({
    trigger:e,
    start:"top 55%",
    end:"bottom 55%",
    onToggle:s=>s.isActive&&setActive(id)
   });
  });

  mm.add("(prefers-reduced-motion:no-preference)",()=>{
   gsap.fromTo(".hero .bg",
    {yPercent:0,scale:1.05},
    {
     yPercent:6,ease:"none",
     scrollTrigger:{
      trigger:".hero",
      start:"top top",
      end:"bottom top",
      scrub:true
     }
    }
   );

   gsap.to(".hero .wrap",{
    yPercent:-10,
    opacity:.15,
    ease:"none",
    scrollTrigger:{
     trigger:".hero",
     start:"25% top",
     end:"bottom top",
     scrub:true
    }
   });

   gsap.utils.toArray(".pic img").forEach(i=>{
    gsap.fromTo(i,
     {yPercent:-6,scale:1.12},
     {
      yPercent:6,ease:"none",
      scrollTrigger:{
       trigger:i.parentElement,
       scrub:true
      }
     }
    );
   });

   gsap.set(".gal img,.ev",{opacity:0,y:50});

   ScrollTrigger.batch(".gal img,.ev",{
    start:"clamp(top 92%)",
    once:true,
    onEnter:b=>gsap.to(b,{
     opacity:1,y:0,stagger:.1,duration:.9,ease:"power3.out"
    })
   });

   const tw=gsap.to(".mq div",{
    xPercent:-50,
    ease:"none",
    duration:34,
    repeat:-1
   });

   ScrollTrigger.create({
    start:0,
    end:"max",
    onUpdate:s=>{
     const v=Math.min(Math.abs(s.getVelocity())/500,5);

     gsap.to(tw,{
      timeScale:1+v,
      duration:.25,
      overwrite:true
     });

     gsap.to(tw,{
      timeScale:1,
      duration:1,
      delay:.25
     });
    }
   });

   const sl=gsap.utils.toArray(".hero .bg i");

   if(sl.length>1){
    gsap.set(sl,{opacity:0,scale:1.12});
    gsap.set(sl[0],{opacity:1});

    const kb=el=>gsap.fromTo(el,
     {scale:1.12},
     {scale:1,duration:9,ease:"none"}
    );

    kb(sl[0]);

    let n=0;

    const call=gsap.delayedCall(6,()=>{
     const a=sl[n];
     n=(n+1)%sl.length;

     const b=sl[n];

     gsap.set(b,{zIndex:2});
     kb(b);

     gsap.to(b,{
      opacity:1,
      duration:1.4,
      ease:"power2.inOut",
      onComplete:()=>{
       gsap.set(a,{opacity:0,zIndex:1});
       gsap.set(b,{zIndex:1});
      }
     });

     call.restart(true);
    });
   }

   gsap.utils.toArray("h2").forEach(h=>{
    gsap.fromTo(h,
     {clipPath:"inset(0 0 100% 0)",yPercent:25},
     {
      clipPath:"inset(0 0 0% 0)",
      yPercent:0,
      duration:1,
      ease:"power3.out",
      clearProps:"clipPath,transform",
      scrollTrigger:{
       trigger:h,
       start:"clamp(top 88%)",
       once:true
      }
     }
    );
   });
  });

  const rf=()=>ScrollTrigger.refresh();

  addEventListener("load",rf);

  let rt;

  const ro=new ResizeObserver(()=>{
   clearTimeout(rt);
   rt=setTimeout(rf,200);
  });

  ro.observe(document.body);

  return()=>{
   mm.revert();
   ro.disconnect();
   removeEventListener("load",rf);
  };
 },[]);

 /* Loading curtain */
 useGsap(()=>{
  const rdy=()=>document.body.classList.add("ready");
  const fs=setTimeout(rdy,3000);

  if(RM()){
   rdy();
   gsap.set(".curtain",{display:"none"});
   return()=>clearTimeout(fs);
  }

  gsap.timeline()
   .fromTo(".curtain img",
    {scale:.85,opacity:0},
    {scale:1,opacity:1,duration:.7,ease:"power2.out"}
   )
   .to(".curtain",{
    yPercent:-100,
    duration:.9,
    ease:"power4.inOut",
    delay:.25,
    onStart:rdy
   })
   .set(".curtain",{display:"none"});

  return()=>clearTimeout(fs);
 },[]);

 /* Hover effects */
 useGsap(()=>{
  if(!matchMedia("(hover:hover) and (pointer:fine)").matches||RM())return;

  const S=".btn,.item,.ev,.cc,.stat";

  const mv=e=>{
   const t=e.target.closest&&e.target.closest(S);
   if(!t)return;

   const r=t.getBoundingClientRect();
   const px=(e.clientX-r.left)/r.width;
   const py=(e.clientY-r.top)/r.height;

   t.style.setProperty("--mx",px*100+"%");
   t.style.setProperty("--my",py*100+"%");

   if(t.matches(".item,.ev")){
    t.style.transform=
     "perspective(800px) rotateY("+(px-.5)*7+"deg) rotateX("+(-(py-.5)*7)+"deg) translateY(-4px)";
   }

   if(t.matches(".btn")){
    gsap.to(t,{
     x:(px-.5)*10,
     y:(py-.5)*8,
     duration:.3,
     overwrite:"auto"
    });
   }
  };

  const lv=e=>{
   const t=e.target.closest&&e.target.closest(".btn,.item,.ev");

   if(!t||t.contains(e.relatedTarget))return;

   if(t.matches(".btn")){
    gsap.to(t,{
     x:0,y:0,duration:.6,ease:"elastic.out(1,.5)"
    });
   }else{
    t.style.transform="";
   }
  };

  document.addEventListener("pointermove",mv);
  document.addEventListener("mouseout",lv);

  return()=>{
   document.removeEventListener("pointermove",mv);
   document.removeEventListener("mouseout",lv);
  };
 },[]);

 const w=MENU.map(m=>m[L==="ar"?3:2]);
 const mq=w.concat(w,w,w);

 const soc=[
  ["https://www.instagram.com/zirl.ex?avpt=MXkwcnR6aGZtcWkxcg==","ig","Instagram zirlex"],
  ["https://x.com/Zirlexxx","x","X zirlex"],
  ["https://www.facebook.com/share/1CukK26ADf/","fb","Facebook zirlex"]
 ];

 return html`
  <div className="curtain" aria-hidden="true">
   <img src=${URL_.logo} alt=""/>
  </div>

  <a className="skip" href="#menu">
   ${L==="ar"?"تخطّي إلى المحتوى":"Aller au contenu"}
  </a>

  <${Nav}
   t=${t}
   active=${active}
   sc=${sc}
   hide=${hide}
   open=${open}
   setOpen=${setOpen}
   toggle=${()=>setL(L==="fr"?"ar":"fr")}
  />

  <main>
   <${Hero} t=${t}/>

   /* مشهد القهوة السينمائي الجديد */
   <${CoffeeScene} L=${L}/>

   <div className="mq" aria-hidden="true">
    <div>
     ${mq.map((x,i)=>html`<span key=${i}>${x}</span>`)}
    </div>
   </div>

   <${Menu} t=${t} L=${L}/>

   <section className="feat">
    <div className="wrap two">
     <${Rv} className="pic">
      <img src=${URL_.trio} alt="Cheesecakes fraise, pistache et lotus"/>
     <//>

     <${Rv} delay=${120}>
      <h2>${t.fT}</h2>
      <p className="lead" style=${{marginBottom:0}}>${t.fP}</p>
      <div className="chips">
       ${t.k.map(x=>html`<span key=${x}>${x}</span>`)}
      </div>
     <//>
    </div>
   </section>

   <${Reserve} t=${t} L=${L}/>
   <${Gallery} t=${t}/>

   <section id="avis" className="feat">
    <div className="wrap">
     <${Rv}>
      <h2>${t.rT}</h2>

      <div className="rate">
       <div className="big"><${Count} to=${3.6}/></div>
       <div>
        <div className="stars">★★★★☆</div>
        <p style=${{margin:"6px 0 0",color:"var(--mute)"}}>${t.rS}</p>
       </div>
      </div>

      <div className="quote">
       <div className="stars">★★★★★</div>
       <q lang="ar" dir="rtl">المكان جميل و مناسب للعائلة و الأصدقاء</q>
       <small>${t.rQ}</small>
      </div>

      <div style=${{marginTop:22}}>
       <a className="btn s sm" href=${MAPS}
        target="_blank" rel="noopener">${t.rev}</a>
      </div>
     <//>
    </div>
   </section>

   <${Contact} t=${t}/>
  </main>

  <footer>
   <div className="wrap">
    <div className="ft">
     <a className="logo" href="#top">
      <img src=${URL_.logo} alt=""/>Square Coffee
     </a>

     <nav>
      ${NAV.slice(1).map(([id,k])=>html`
       <a key=${id} href=${"#"+id}>${t[k]}</a>
      `)}
     </nav>
    </div>

    <div className="by" style=${{letterSpacing:0}}>
     © 2026 Square Coffee · Draâ El Mizan · ${t.rights}
    </div>

    <div className="by">by zirlex</div>

    <div className="soc">
     ${soc.map(([h,n,a])=>html`
      <a key=${n} href=${h} target="_blank" rel="noopener" aria-label=${a}>
       <${Ico} n=${n}/>
      </a>
     `)}
    </div>
   </div>
  </footer>

  <nav className="dock" aria-label="Actions rapides">
   <a href=${"tel:"+PHONE}><${Ico} n="phone"/>${t.call}</a>
   <a className="p" href="#reservation"><${Ico} n="clock"/>${t.n5}</a>
   <a href=${MAPS} target="_blank" rel="noopener"><${Ico} n="pin"/>${t.go}</a>
  </nav>

  <${Cursor}/>

  <button className=${"top"+(tp?" on":"")}
   type="button" aria-label="Top"
   onClick=${()=>scrollTo({top:0,behavior:"smooth"})}>
   <${Ico} n="up" stroke=${1}/>
  </button>
 `
}

ReactDOM.createRoot(document.getElementById("root"))
 .render(html`<${EB}><${App}/><//>`);
