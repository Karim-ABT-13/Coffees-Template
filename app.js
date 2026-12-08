
const { useState, useEffect, useRef } = React;
const html = htm.bind(React.createElement);

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

const URLS = {
  logo: "logo.png",
  front: "front.jpg",
  fraise: "fraise.jpg",
  lotus: "lotus.jpg",
  pista: "pista.jpg",
  trio: "trio.jpg",
  pancake: "pancake.jpg",
  fruits: "fruits.jpg",
  trays: "trays.jpg",
  orange: "orange.jpg",
  diabolo: "diabolo.jpg"
};

const MAPS = "https://maps.app.goo.gl/Z13DSxhkeiVGJ7Bq8";
const IG = "https://www.instagram.com/squar_coffee/";
const PHONE = "0552564675";
const PHONE_FMT = "0552 56 46 75";

const MENU = [
  ["fraise", "d", "Cheesecake Fraise", "تشيز كيك الفراولة", "Mousse onctueuse et nappage fraise sur lit de biscuit.", "موس ناعم بطبقة فراولة على قاعدة بسكويت."],
  ["lotus", "d", "Cheesecake Lotus", "تشيز كيك لوتس", "Crème douce parfumée au biscuit Lotus.", "كريمة ناعمة بنكهة بسكويت لوتس."],
  ["pista", "d", "Cheesecake Pistache", "تشيز كيك الفستق", "Crème de pistache et éclats de pistaches.", "كريمة الفستق مع حبات فستق مقرمشة.", "400 DA"],
  ["pancake", "d", "Pancakes", "بان كيك", "Chocolat, banane, fraise et biscuit sur pile moelleuse.", "شوكولاتة وموز وفراولة وبسكويت فوق طبقات طرية."],
  ["fruits", "d", "Assiette de fruits", "طبق الفواكه", "Pastèque, fraises, banane, orange et menthe fraîche.", "بطيخ وفراولة وموز وبرتقال ونعناع طازج."],
  ["orange", "b", "Jus d’orange", "عصير البرتقال", "Servi bien frais, avec sa tranche d’orange.", "يُقدَّم بارداً مع شريحة برتقال."],
  ["diabolo", "b", "Diabolo", "ديابولو", "Citron, menthe et glaçons, pour une pause fraîcheur.", "ليمون ونعناع وثلج لاستراحة منعشة."]
];

const HERO_SLIDES = ["front", "pancake", "trio", "orange"];
const GALLERY = ["front", "trays", "pancake", "fruits", "orange", "diabolo", "lotus", "pista"];

const EVENTS = [
  ["fraise", "Rendez-vous romantique", "موعد رومانسي", "Tables d’angle dans un cadre calme, pour un moment à deux.", "طاولات هادئة للحظات خاصة لشخصين."],
  ["trays", "Réunion de famille", "تجمع عائلي", "Un espace convivial pour se retrouver en famille.", "فضاء مريح للقاء العائلة."],
  ["diabolo", "Soirée entre amis", "سهرة مع الأصدقاء", "Retrouvez vos amis autour de desserts et boissons.", "التقِ بأصدقائك حول الحلويات والمشروبات."],
  ["trio", "Anniversaire", "عيد ميلاد", "Des desserts pour célébrer votre journée spéciale.", "حلويات للاحتفال بيومك المميز."]
];

const NAV = [
  ["top", "n0"],
  ["menu", "n1"],
  ["galerie", "n2"],
  ["avis", "n3"],
  ["contact", "n4"],
  ["reservation", "n5"]
];

const T = {
  fr: {
    n0:"Accueil", n1:"Menu", n2:"Galerie", n3:"Avis", n4:"Contact", n5:"Réserver",
    go:"Itinéraire", lang:"العربية", open:"Ouvert 24h/24, 7j/7",
    h1a:"Square", h1b:"Coffee",
    sub:"Café, desserts et boissons fraîches à Draâ El Mizan. Un cadre soigné, entre amis ou en famille.",
    c1:"Découvrir le menu", s1:"avis Google", s2:"Ouvert", s3:"Tizi Ouzou",
    menuT:"Au menu", menuP:"Quelques-unes de nos créations. Faites glisser pour tout voir.",
    all:"Tout", des:"Desserts", bev:"Boissons",
    fT:"Trois cheesecakes, trois caractères",
    fP:"Fraise, lotus ou pistache : choisissez votre part, ou goûtez les trois.",
    k:["Milkshake","Crêpes","Cadre soigné","Personnel chaleureux","Propreté"],
    gT:"En images", gP:"Nos plats, nos boissons et notre espace.",
    rT:"Ce que disent nos clients", rS:"75 avis sur Google Maps",
    rQ:"Mohamed Redha Taileb · 5/5 · Google Maps",
    cT:"Nous trouver", aL:"Adresse", aV:"Draâ El Mizan, Tizi Ouzou (N25)",
    hL:"Horaires", hV:"Ouvert 24h/24, 7j/7", iL:"Instagram",
    c3:"Ouvrir dans Google Maps", rights:"Tous droits réservés",
    resT:"Réservez votre moment", resP:"Une occasion à fêter ? Appelez-nous pour réserver votre table.",
    resN:"Précisez la date, l’heure et le nombre de personnes.",
    pL:"Téléphone", call:"Appeler", rev:"Donner votre avis",
    showMap:"Afficher la carte", mapNote:"Charger Google Maps"
  },

  ar: {
    n0:"الرئيسية", n1:"القائمة", n2:"الصور", n3:"الآراء", n4:"اتصل بنا", n5:"احجز",
    go:"الاتجاهات", lang:"Français", open:"مفتوح 24 ساعة، 7 أيام في الأسبوع",
    h1a:"سكوير", h1b:"كوفي",
    sub:"قهوة وحلويات ومشروبات منعشة في ذراع الميزان. أجواء راقية للأصدقاء والعائلة.",
    c1:"اكتشف القائمة", s1:"تقييم على جوجل", s2:"مفتوح", s3:"تيزي وزو",
    menuT:"القائمة", menuP:"بعض من إبداعاتنا. اسحب لترى المزيد.",
    all:"الكل", des:"حلويات", bev:"مشروبات",
    fT:"ثلاث تشيز كيك، ثلاث نكهات",
    fP:"فراولة أو لوتس أو فستق: اختر قطعتك، أو جرّب الثلاث.",
    k:["ميلك شيك","كريب","مكان أنيق","طاقم لطيف","نظافة"],
    gT:"صور المكان", gP:"أطباقنا ومشروباتنا وفضاؤنا.",
    rT:"آراء زبائننا", rS:"75 تقييماً على خرائط جوجل",
    rQ:"Mohamed Redha Taileb · 5/5 · خرائط جوجل",
    cT:"موقعنا", aL:"العنوان", aV:"ذراع الميزان، تيزي وزو (الطريق الوطني 25)",
    hL:"أوقات العمل", hV:"مفتوح 24 ساعة، 7 أيام في الأسبوع", iL:"إنستغرام",
    c3:"افتح في خرائط جوجل", rights:"جميع الحقوق محفوظة",
    resT:"احجز لحظتك", resP:"مناسبة تريد الاحتفال بها؟ اتصل بنا لحجز طاولتك.",
    resN:"حدّد التاريخ والوقت وعدد الأشخاص.",
    pL:"الهاتف", call:"اتصل",
    rev:"أضف تقييمك", showMap:"عرض الخريطة", mapNote:"تحميل خرائط جوجل"
  }
};

const PATHS = {
  pin:"M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z",
  clock:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.4l3.8 2.3-.8 1.3L11 13V7h2z",
  ig:"M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  phone:"M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
  arrow:"M9 4l8 8-8 8",
  up:"M12 19V5M5 12l7-7 7 7"
};

function Icon({name, stroke=false}) {
  return html`
    <svg viewBox="0 0 24 24" aria-hidden="true"
      fill=${stroke ? "none" : "currentColor"}
      stroke=${stroke ? "currentColor" : "none"}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d=${PATHS[name] || PATHS.arrow}/>
    </svg>
  `;
}

function Reveal({children, className=""}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    if (
      window.gsap &&
      window.ScrollTrigger &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(ref.current,
        {opacity:0, y:35},
        {
          opacity:1,
          y:0,
          duration:.85,
          ease:"power3.out",
          scrollTrigger:{
            trigger:ref.current,
            start:"top 88%",
            once:true
          }
        }
      );
    } else {
      ref.current.classList.add("in");
    }
  }, []);

  return html`
    <div ref=${ref} className=${"rv "+className}>
      ${children}
    </div>
  `;
}

function Navigation({t,L,setL,open,setOpen,active,sc}) {
  return html`
    <header className=${"nav"+(sc?" s":"")}>
      <div className="wrap in">
        <a className="logo" href="#top" onClick=${()=>setOpen(false)}>
          <img src=${URLS.logo} alt=""/>
          Square Coffee
        </a>

        <nav className="links" aria-label="Main navigation">
          ${NAV.map(([id,key])=>html`
            <a className=${active===id?"on":""} href=${"#"+id}>
              ${t[key]}
            </a>
          `)}
        </nav>

        <div className="tools">
          <button className="lang" onClick=${()=>setL(L==="fr"?"ar":"fr")}>
            ${t.lang}
          </button>

          <a className="btn sm s cta" href=${MAPS} target="_blank" rel="noreferrer">
            ${t.go}
          </a>

          <button
            className=${"burger"+(open?" on":"")}
            aria-label="Menu"
            aria-expanded=${open}
            onClick=${()=>setOpen(!open)}>
            <i></i><i></i>
          </button>
        </div>
      </div>

      <div className=${"ov"+(open?" on":"")}>
        ${NAV.map(([id,key])=>html`
          <a href=${"#"+id} onClick=${()=>setOpen(false)}>
            ${t[key]}
          </a>
        `)}
      </div>
    </header>
  `;
}

function Hero({t}) {
  return html`
    <section className="hero" id="top">
      <div className="bg">
        ${HERO_SLIDES.map(k=>html`
          <i style=${{backgroundImage:`url("${URLS[k]}")`}}></i>
        `)}
      </div>

      <div className="beams"></div>

      <div className="wrap hero-content">
        <div className="badge">
          <span className="dot"></span>
          ${t.open}
        </div>

        <h1>
          <span><b>${t.h1a}</b></span>
          <span><b>${t.h1b}</b></span>
        </h1>

        <p className="sub">${t.sub}</p>

        <div className="btns">
          <a className="btn p" href="#menu">${t.c1}</a>
          <a className="btn s" href=${MAPS} target="_blank" rel="noreferrer">
            ${t.go}
          </a>
        </div>

        <div className="stats">
          <div className="stat">
            <b>3.6 ★</b>
            <span>${t.s1}</span>
          </div>
          <div className="stat">
            <b>24/7</b>
            <span>${t.s2}</span>
          </div>
          <div className="stat">
            <b>Draâ El Mizan</b>
            <span>${t.s3}</span>
          </div>
        </div>
      </div>

      <div className="cue"><span></span></div>
    </section>
  `;
}

/*
  SCROLL CONTROLLED VIDEO
  الفيديو لا يعمل تلقائياً.
  موضع السكرول هو الذي يتحكم في currentTime.
  النزول = تقدم الفيديو.
  الصعود = رجوع الفيديو.
*/

function VideoScene({L}) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;

    if (!video || !section) return;

    let frame = 0;
    let duration = 0;
    let lastTime = -1;

    const update = () => {
      if (!duration || !Number.isFinite(duration)) return;

      const rect = section.getBoundingClientRect();
      const travel = section.offsetHeight - window.innerHeight;

      const progress = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(travel, 1))
      );

      const target = progress * duration;

      if (Math.abs(target - lastTime) > 0.035) {
        lastTime = target;

        try {
          video.currentTime = target;
        } catch (error) {
          // The browser may not be ready to seek yet.
        }
      }
    };

    const requestUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    const onMetadata = () => {
      duration = video.duration;
      requestUpdate();
    };

    video.addEventListener("loadedmetadata", onMetadata);
    video.addEventListener("durationchange", onMetadata);

    window.addEventListener("scroll", requestUpdate, {passive:true});
    window.addEventListener("resize", requestUpdate);

    if (video.readyState >= 1) {
      onMetadata();
    }

    return () => {
      cancelAnimationFrame(frame);

      video.removeEventListener("loadedmetadata", onMetadata);
      video.removeEventListener("durationchange", onMetadata);

      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return html`
    <section
      className="video-scene"
      ref=${sectionRef}
      aria-label=${L==="ar" ? "فيديو يتحرك مع التمرير" : "Scroll-controlled video"}>

      <div className="video-frame">
        <video
          ref=${videoRef}
          className="coffee-video"
          muted
          playsInline
          preload="auto"
          poster="front.jpg">

          <source src="coffee-scene.mp4" type="video/mp4"/>
        </video>

        <div className="video-overlay"></div>
      </div>
    </section>
  `;
}

function MenuSection({t,L}) {
  const [cat,setCat] = useState("all");
  const rail = useRef(null);

  const items = MENU.filter(m=>cat==="all"||m[1]===cat);

  const titleIndex = L==="ar" ? 3 : 2;
  const descIndex = L==="ar" ? 5 : 4;

  const scroll = d => {
    rail.current?.scrollBy({
      left:d*(L==="ar"?-340:340),
      behavior:"smooth"
    });
  };

  return html`
    <section id="menu">
      <div className="wrap">

        <${Reveal}>
          <div className="bar2">
            <div>
              <h2>${t.menuT}</h2>
              <p className="lead">${t.menuP}</p>
            </div>

            <div className="tabs">
              ${[["all",t.all],["d",t.des],["b",t.bev]].map(([k,v])=>html`
                <button
                  className=${"tab"+(cat===k?" on":"")}
                  onClick=${()=>setCat(k)}>
                  ${v}
                </button>
              `)}
            </div>
          </div>
        </${Reveal}>

        <div className="arr">
          <button aria-label="Previous" onClick=${()=>scroll(-1)}>
            <${Icon} name="arrow" stroke=${true}/>
          </button>

          <button aria-label="Next" onClick=${()=>scroll(1)}>
            <${Icon} name="arrow" stroke=${true}/>
          </button>
        </div>

        <div className="rail" ref=${rail}>
          ${items.map(m=>html`
            <article className="item">
              <div className="ph">
                <img src=${URLS[m[0]]} alt=${m[titleIndex]} loading="lazy"/>
              </div>

              <div className="t">
                <div className="hd">
                  <h3>${m[titleIndex]}</h3>
                  ${m[6] ? html`<span className="pr">${m[6]}</span>` : ""}
                </div>

                <p>${m[descIndex]}</p>
              </div>
            </article>
          `)}
        </div>

      </div>
    </section>
  `;
}

function Feature({t,L}) {
  return html`
    <section className="feat">
      <div className="wrap two">

        <div className="pic">
          <img src="trio.jpg" alt="Cheesecakes" loading="lazy"/>
        </div>

        <${Reveal}>
          <h2>${t.fT}</h2>
          <p className="lead">${t.fP}</p>

          <div className="chips">
            ${t.k.map(x=>html`<span>${x}</span>`)}
          </div>
        </${Reveal}>

      </div>
    </section>
  `;
}

function Reservation({t,L}) {
  const titleIndex = L==="ar" ? 2 : 1;
  const descIndex = L==="ar" ? 4 : 3;

  return html`
    <section id="reservation">
      <div className="wrap">

        <${Reveal}>
          <h2>${t.resT}</h2>
          <p className="lead">${t.resP}</p>
        </${Reveal}>

        <div className="evs">
          ${EVENTS.map(e=>html`
            <article className="ev">
              <img src=${URLS[e[0]]} alt="" loading="lazy"/>

              <div>
                <h3>${e[titleIndex]}</h3>
                <p>${e[descIndex]}</p>

                <a className="btn sm s" href=${"tel:"+PHONE}>
                  ${t.n5}
                </a>
              </div>
            </article>
          `)}
        </div>

        <div className="note">
          ${t.resN}
          <a className="btn p sm" href=${"tel:"+PHONE}>
            ${t.call} · ${PHONE_FMT}
          </a>
        </div>

      </div>
    </section>
  `;
}

function Gallery({t}) {
  const [selected,setSelected] = useState(-1);

  useEffect(()=>{
    if(selected<0) return;

    const key=e=>{
      if(e.key==="Escape") setSelected(-1);

      if(e.key==="ArrowRight") {
        setSelected(x=>(x+1)%GALLERY.length);
      }

      if(e.key==="ArrowLeft") {
        setSelected(x=>(x+GALLERY.length-1)%GALLERY.length);
      }
    };

    document.body.classList.add("lock");
    window.addEventListener("keydown",key);

    return()=>{
      window.removeEventListener("keydown",key);
      document.body.classList.remove("lock");
    };
  },[selected]);

  return html`
    <section id="galerie">
      <div className="wrap">

        <${Reveal}>
          <h2>${t.gT}</h2>
          <p className="lead">${t.gP}</p>
        </${Reveal}>

        <div className="gal">
          ${GALLERY.map((k,i)=>html`
            <img
              src=${URLS[k]}
              alt=${"Square Coffee "+k}
              loading="lazy"
              onClick=${()=>setSelected(i)}
            />
          `)}
        </div>

        ${selected>=0 ? html`
          <div className="lb" onClick=${()=>setSelected(-1)}>
            <img
              src=${URLS[GALLERY[selected]]}
              alt="Square Coffee"
              onClick=${e=>e.stopPropagation()}
            />

            <button className="x" aria-label="Close" onClick=${()=>setSelected(-1)}>×</button>

            <button className="pv" aria-label="Previous"
              onClick=${e=>{
                e.stopPropagation();
                setSelected((selected+GALLERY.length-1)%GALLERY.length);
              }}>‹</button>

            <button className="nx" aria-label="Next"
              onClick=${e=>{
                e.stopPropagation();
                setSelected((selected+1)%GALLERY.length);
              }}>›</button>
          </div>
        ` : ""}

      </div>
    </section>
  `;
}

function Reviews({t}) {
  return html`
    <section id="avis">
      <div className="wrap">

        <${Reveal}>
          <h2>${t.rT}</h2>

          <div className="rate">
            <div className="big">3.6</div>

            <div>
              <div className="stars">★★★★☆</div>
              <p>${t.rS}</p>
            </div>
          </div>

          <div className="quote">
            <div className="stars">★★★★★</div>
            <q>${t.rQ}</q>
            <small>Google Maps</small>
          </div>

          <p>
            <a className="btn s" href=${MAPS} target="_blank" rel="noreferrer">
              ${t.rev}
            </a>
          </p>
        </${Reveal}>

      </div>
    </section>
  `;
}

function MapEmbed({t}) {
  const [show,setShow] = useState(false);

  return html`
    <div className="map">
      ${show ? html`
        <iframe
          title="Square Coffee map"
          loading="lazy"
          src="https://www.google.com/maps?q=Draa+El+Mizan+Tizi+Ouzou&output=embed"
          referrerPolicy="no-referrer-when-downgrade">
        </iframe>
      ` : html`
        <button className="mapph" onClick=${()=>setShow(true)}>
          <${Icon} name="pin"/>
          ${t.showMap}
          <small>${t.mapNote}</small>
        </button>
      `}
    </div>
  `;
}

function Contact({t}) {
  return html`
    <section id="contact">
      <div className="wrap two">

        <div>
          <${Reveal}>
            <h2>${t.cT}</h2>

            <div className="cards">

              <div className="cc">
                <${Icon} name="pin"/>
                <div>
                  <small>${t.aL}</small>
                  <b>${t.aV}</b>
                </div>
              </div>

              <div className="cc">
                <${Icon} name="clock"/>
                <div>
                  <small>${t.hL}</small>
                  <b>${t.hV}</b>
                </div>
              </div>

              <a className="cc" href=${"tel:"+PHONE}>
                <${Icon} name="phone"/>
                <div>
                  <small>${t.pL}</small>
                  <b>${PHONE_FMT}</b>
                </div>
              </a>

              <a className="cc" href="mailto:squarecoffeedem@gmail.com">
                <${Icon} name="arrow"/>
                <div>
                  <small>Email</small>
                  <b>squarecoffeedem@gmail.com</b>
                </div>
              </a>

              <a className="cc" href="https://www.tiktok.com/@square.coffee7" target="_blank" rel="noreferrer">
                <${Icon} name="arrow"/>
                <div>
                  <small>TikTok</small>
                  <b>@square.coffee7</b>
                </div>
              </a>

              <a className="cc" href=${IG} target="_blank" rel="noreferrer">
                <${Icon} name="ig"/>
                <div>
                  <small>${t.iL}</small>
                  <b>@squar_coffee</b>
                </div>
              </a>

            </div>
          </${Reveal}>
        </div>

        <div>
          <div className="sq">
            <div>
              <img src=${URLS.logo} alt="Square Coffee"/>
              <h3>Square Coffee</h3>

              <a className="btn p" href=${MAPS} target="_blank" rel="noreferrer">
                ${t.c3}
              </a>
            </div>
          </div>

          <${MapEmbed} t=${t}/>
        </div>

      </div>
    </section>
  `;
}

function App() {
  const [L,setL] = useState(()=>{
    try {
      const v=localStorage.getItem("sq-lang");
      if(v==="ar"||v==="fr") return v;
    } catch(e) {}

    return (navigator.language||"").startsWith("ar") ? "ar" : "fr";
  });

  const [open,setOpen] = useState(false);
  const [active,setActive] = useState("top");
  const [sc,setSc] = useState(false);
  const [top,setTop] = useState(false);

  const t=T[L];

  useEffect(()=>{
    document.documentElement.lang=L;
    document.documentElement.dir=L==="ar"?"rtl":"ltr";

    try {
      localStorage.setItem("sq-lang",L);
    } catch(e) {}
  },[L]);

  useEffect(()=>{
    document.body.classList.toggle("lock",open);

    const key=e=>{
      if(e.key==="Escape") setOpen(false);
    };

    window.addEventListener("keydown",key);

    return()=>window.removeEventListener("keydown",key);
  },[open]);

  useEffect(()=>{
    const onScroll=()=>{
      const y=window.scrollY;
      const max=document.documentElement.scrollHeight-window.innerHeight;

      document.documentElement.style.setProperty(
        "--p",
        max>0 ? String(y/max) : "0"
      );

      setSc(y>40);
      setTop(y>700);

      let current="top";

      NAV.forEach(([id])=>{
        const el=document.getElementById(id);

        if(el && el.getBoundingClientRect().top<window.innerHeight*.55) {
          current=id;
        }
      });

      setActive(current);
    };

    onScroll();

    window.addEventListener("scroll",onScroll,{passive:true});

    return()=>window.removeEventListener("scroll",onScroll);
  },[]);

  useEffect(()=>{
    if(
      !window.gsap ||
      !window.ScrollTrigger ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const ctx=gsap.context(()=>{
      gsap.fromTo(
        ".hero .bg",
        {scale:1.05,y:0},
        {
          scale:1.05,
          y:70,
          ease:"none",
          scrollTrigger:{
            trigger:".hero",
            start:"top top",
            end:"bottom top",
            scrub:true
          }
        }
      );

      gsap.to(".hero .hero-content",{
        yPercent:-10,
        opacity:.18,
        ease:"none",
        scrollTrigger:{
          trigger:".hero",
          start:"25% top",
          end:"bottom top",
          scrub:true
        }
      });

      const slides=gsap.utils.toArray(".hero .bg i");

      if(slides.length>1) {
        gsap.set(slides,{opacity:0});
        gsap.set(slides[0],{opacity:1});

        let index=0;

        const swap=()=>{
          const prev=slides[index];
          index=(index+1)%slides.length;

          gsap.to(slides[index],{opacity:1,duration:1.3});
          gsap.to(prev,{opacity:0,duration:1.3});
        };

        const timer=window.setInterval(swap,6000);

        return()=>window.clearInterval(timer);
      }
    });

    return()=>ctx.revert();
  },[]);

  const socials=[
    ["https://www.instagram.com/zirl.ex","ig","Instagram Zirlex"],
    ["https://x.com/Zirlexxx","arrow","X Zirlex"],
    ["https://www.facebook.com/share/1CukK26ADf/","arrow","Facebook Zirlex"]
  ];

  return html`

    <${Navigation}
      t=${t}
      L=${L}
      setL=${setL}
      open=${open}
      setOpen=${setOpen}
      active=${active}
      sc=${sc}
    />

    <main id="main" inert=${open}>

      <${Hero} t=${t}/>

      <${VideoScene} L=${L}/>

      <${MenuSection} t=${t} L=${L}/>

      <${Feature} t=${t} L=${L}/>

      <${Reservation} t=${t} L=${L}/>

      <${Gallery} t=${t}/>

      <${Reviews} t=${t}/>

      <${Contact} t=${t}/>

    </main>

    <footer>
      <div className="wrap">

        <div className="ft">
          <b>Square Coffee</b>

          <nav>
            ${NAV.slice(1).map(([id,key])=>html`
              <a href=${"#"+id}>${t[key]}</a>
            `)}
          </nav>
        </div>

        <div className="by">
          © 2026 Square Coffee · Draâ El Mizan · ${t.rights}
          <br/>
          by zirlex
        </div>

        <div className="soc">
          ${socials.map(([url,icon,label])=>html`
            <a
              href=${url}
              target="_blank"
              rel="noreferrer"
              aria-label=${label}>
              <${Icon} name=${icon}/>
            </a>
          `)}
        </div>

      </div>
    </footer>

    <div className="dock">
      <a href=${"tel:"+PHONE}>
        <${Icon} name="phone"/>
        ${t.call}
      </a>

      <a className="p" href="#reservation">
        ${t.n5}
      </a>

      <a href=${MAPS} target="_blank" rel="noreferrer">
        <${Icon} name="pin"/>
        ${t.go}
      </a>
    </div>

    <button
      className=${"top"+(top?" on":"")}
      aria-label="Back to top"
      onClick=${()=>window.scrollTo({top:0,behavior:"smooth"})}>
      <${Icon} name="up" stroke=${true}/>
    </button>

  `;
}

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  html`<${App}/>`
);
