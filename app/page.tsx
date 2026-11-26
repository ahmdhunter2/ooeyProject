import Image from "next/image";
import CookieBlob from "./components/CookieBlob";
import { AddButton, CartButton, CartProvider } from "./components/Cart";
import Reveal from "./components/Reveal";

/* ------------------------------------------------------------------ */
/*  Content (placeholder flavours & prices: swap with the client's)   */
/* ------------------------------------------------------------------ */

const flavors = [
  { name: "دبل فادج", desc: "براوني وكوكي في قضمة واحدة طرية", price: "٦٥", tone: "pink", tag: "الأشهر" },
  { name: "كلاسيك تشوكلت تشيب", desc: "زبدة بنية وقطع شوكولاتة في كل حتة", price: "٥٥", tone: "yellow" },
  { name: "ريد فيلفت", desc: "قلب كريم تشيز وشوكولاتة بيضا", price: "٦٥", tone: "lavender" },
  { name: "بيستاشيو", desc: "كريمة فستق وقطع فستق محمّص", price: "٧٥", tone: "lime", tag: "جديد" },
  { name: "لوتس كرمل", desc: "زبدة لوتس سايحة وصوص كرمل", price: "٦٥", tone: "blue" },
] as const;

const products = [
  {
    name: "علبة أووي",
    meta: "٦ قطع دبل فادج · ٢٥٠ جم",
    price: "٣٤٠",
    img: "/images/tins.webp",
    w: 1393,
    h: 1129,
    tone: "cream",
    note: "الأكثر مبيعاً",
  },
  {
    name: "شنطة الهدايا",
    meta: "١٢ قطعة مشكّلة + كوباية أووي",
    price: "٦٢٠",
    img: "/images/bag-cup.webp",
    w: 1535,
    h: 1024,
    tone: "lavender",
    note: "للمناسبات",
  },
  {
    name: "بالقطعة",
    meta: "اختار الطعم اللي على مزاجك",
    price: "٥٥",
    img: "/images/cookies.webp",
    w: 369,
    h: 227,
    tone: "lime",
    note: "على مزاجك",
  },
] as const;

const ticker = ["طرية", "غنية", "ما تتقاومش", "معمولة بحب", "طازة كل يوم", "شوكولاتة لآخر قضمة"];

/* ------------------------------------------------------------------ */

function Sparkle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c.9 6.6 4.5 10.6 12 12-7.5 1.4-11.1 5.4-12 12-.9-6.6-4.5-10.6-12-12C7.5 10.6 11.1 6.6 12 0Z" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Header() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <a href="#" className="nav__logo" aria-label="أووي! الصفحة الرئيسية">
          <img src="/brand/logo-blue.svg" alt="أووي!" width={127} height={60} />
        </a>
        <nav className="nav__links" aria-label="القائمة الرئيسية">
          <a href="#" aria-current="page">الرئيسية</a>
          <a href="#menu">المنيو</a>
          <a href="#gifts">الهدايا</a>
          <a href="#story">حكايتنا</a>
          <a href="#contact">تواصل معانا</a>
        </nav>
        <div className="nav__actions">
          <a href="#menu" className="btn btn--blue nav__cta">
            اطلب دلوقتي
          </a>
          <CartButton />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero container" aria-label="أووي!">
      {/* Main card */}
      <div className="card hero__main">
        <span className="hero__eyebrow">
          <i className="dot" /> مخبوزة النهاردة الصبح
        </span>

        <h1 className="hero__word" aria-label="أووووي!">
          <span className="hero__word-a">أووو</span>
          <span className="hero__word-b">وي!</span>
        </h1>

        <div className="hero__product">
          <span className="hero__burst" aria-hidden="true">
            <i /> <i /> <i />
          </span>
          <Image
            src="/images/tins.webp"
            alt="علب كوكيز أووي دبل فادج مع قطعتين كوكي"
            width={1393}
            height={1129}
            priority
            sizes="(max-width: 900px) 86vw, 560px"
          />
          <span className="price-badge">
            <small>تبدأ من</small>
            <b>٥٥</b>
            <small>ج.م</small>
          </span>
        </div>

        <div className="hero__foot">
          <p className="hero__lead">
            كوكيز طرية من جوه، مقرمشة من بره، ومليانة شوكولاتة لحد آخر قضمة.
          </p>
          <div className="hero__rating">
            <span className="paren">(</span>
            <div>
              <b>٤٫٩</b>
              <small>+٣٠٠٠ تقييم</small>
            </div>
            <span className="paren">)</span>
          </div>
          <div className="hero__thumbs" aria-hidden="true">
            <span className="thumb thumb--active">
              <img src="/images/cookies.webp" alt="" />
            </span>
            <span className="thumb">
              <img src="/images/bag-cup.webp" alt="" />
            </span>
            <span className="thumb">
              <img src="/brand/mascot.svg" alt="" />
            </span>
          </div>
        </div>
      </div>

      {/* Gift card */}
      <a href="#gifts" className="card hero__side hero__gift">
        <h2 className="side__title">هدية؟</h2>
        <p className="side__sub">شنطة أووي جاهزة تتهادى</p>
        <Image
          className="hero__gift-img"
          src="/images/bag-cup.webp"
          alt="شنطة هدايا أووي وكوباية"
          width={1535}
          height={1024}
          sizes="(max-width: 900px) 70vw, 300px"
        />
        <span className="btn btn--ink side__btn">
          اكتشف الهدايا <Arrow />
        </span>
        <span className="side__sticker">
          <img src="/brand/mascot.svg" alt="" width={72} height={72} />
        </span>
      </a>

      {/* Daily card */}
      <a href="#menu" className="card hero__side hero__daily">
        <h2 className="side__title">كل يوم</h2>
        <div className="hero__daily-img">
          <Image
            src="/images/cookies.webp"
            alt="قطعتين كوكي دبل فادج"
            width={369}
            height={227}
            sizes="(max-width: 900px) 70vw, 300px"
          />
          <CookieBlob color="var(--lime)" className="hero__daily-badge">
            <b>٥٥</b>
            <small>ج.م</small>
          </CookieBlob>
        </div>
        <p className="side__sub">طازة من الفرن لحد باب بيتك</p>
      </a>
    </section>
  );
}

function Ticker() {
  const row = [...ticker, ...ticker];
  return (
    <section className="ticker" aria-label="طرية، غنية، ما تتقاومش">
      <div className="ticker__band ticker__band--pink" aria-hidden="true">
        <div className="ticker__track ticker__track--rev">
          {row.map((t, i) => (
            <span key={i}>
              {t} <Sparkle className="ticker__spark" />
            </span>
          ))}
        </div>
      </div>
      <div className="ticker__band ticker__band--blue">
        <div className="ticker__track">
          {row.map((t, i) => (
            <span key={i} aria-hidden={i >= ticker.length}>
              {t} <img src="/brand/mascot.svg" alt="" className="ticker__face" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu" className="menu container">
      <div className="card picks" data-reveal>
        <div className="picks__head">
          <span className="kicker">المنيو</span>
          <h2 className="display">
            الأكثر
            <br />
            طلباً
          </h2>
          <p>خمس طعوم الناس بترجع لها كل مرة. اختار طعمك، أو جرّبهم كلهم.</p>
          <a href="#" className="link-arrow">
            المنيو كله <Arrow />
          </a>
        </div>

        <ol className="picks__list">
          {flavors.map((f, i) => (
            <li key={f.name} className="pick" style={{ ["--i" as string]: i }}>
              <span className={`pick__thumb tone-${f.tone}`}>
                <img src="/images/cookies.webp" alt="" />
              </span>
              <div className="pick__name">
                <h3>{f.name}</h3>
                {"tag" in f && <span className="tag">{f.tag}</span>}
              </div>
              <p className="pick__desc">{f.desc}</p>
              <p className="pick__price">
                <b>{f.price}</b> ج.م<small>القطعة</small>
              </p>
              <AddButton name={f.name} />
            </li>
          ))}
        </ol>
      </div>

      <div id="gifts" className="section-head" data-reveal>
        <h2 className="display">
          اختار <span className="hl">أووي</span> بتاعك
        </h2>
        <p>علبة ليك، شنطة تتهادى، أو قطعة على السريع. كله طازة ومتغلّف بحب.</p>
      </div>

      <div className="products">
        {products.map((p, i) => (
          <article key={p.name} className={`product tone-${p.tone}`} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
            <span className="product__note">{p.note}</span>
            <div className="product__media">
              <Image src={p.img} alt={p.name} width={p.w} height={p.h} sizes="(max-width: 900px) 80vw, 380px" />
            </div>
            <div className="product__body">
              <div>
                <h3>{p.name}</h3>
                <p>{p.meta}</p>
              </div>
              <div className="product__buy">
                <span className="product__price">
                  <b>{p.price}</b> ج.م
                </span>
                <AddButton name={p.name} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Story() {
  const features = [
    { t: "طازة كل يوم", d: "بنخبز الصبح وبنوصّل في نفس اليوم.", c: "var(--yellow)", n: "١" },
    { t: "مكونات حقيقية", d: "زبدة طبيعية وشوكولاتة بلجيكي، من غير مواد حافظة.", c: "var(--pink)", n: "٢" },
    { t: "معمولة بالإيد", d: "كل كوكي بتتشكّل بالإيد، عشان كده مفيش اتنين شبه بعض.", c: "var(--lime)", n: "٣" },
  ];
  return (
    <section id="story" className="story">
      <div className="story__pattern" aria-hidden="true" />
      <div className="container">
        <div className="card story__card" data-reveal>
          <div className="story__mascot">
            <img src="/brand/logo-stack.svg" alt="شعار أووي! مع الماسكوت" width={168} height={168} />
          </div>
          <span className="kicker">حكايتنا</span>
          <h2 className="display story__title">
            إحنا مش بنعمل كوكيز وبس..
            <br />
            إحنا بنعمل لحظة <span className="hl hl--pink">«أووي!»</span>
          </h2>
          <p className="story__text">
            أووي! بدأت بفكرة بسيطة: الكوكي الحلوة بجد لازم تبقى طرية من جوه وتخليك تقولها من أول قضمة. بنخبز
            كل يوم بكميات صغيرة، وبنختار كل مكوّن كأننا بنعمل لنفسنا.
          </p>
          <ul className="features">
            {features.map((f) => (
              <li key={f.t}>
                <CookieBlob color={f.c} className="features__icon">
                  <b>{f.n}</b>
                </CookieBlob>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="container">
      <div className="card cta" data-reveal>
        <div className="cta__copy">
          <h2 className="display cta__title">
            جاهز تقول
            <br />
            أووي؟
          </h2>
          <p>اطلب دلوقتي وهتوصلك طازة، سخنة، وريحتها مالية المكان.</p>
          <div className="cta__btns">
            <a href="#menu" className="btn btn--blue btn--lg">
              اطلب دلوقتي <Arrow />
            </a>
            <a href="#" className="btn btn--ghost btn--lg">
              كلّمنا واتساب
            </a>
          </div>
        </div>
        <div className="cta__media">
          <Image src="/images/tins.webp" alt="" width={1393} height={1129} sizes="(max-width: 900px) 80vw, 520px" />
        </div>
        <div className="checker" aria-hidden="true" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src="/brand/logo-white.svg" alt="أووي!" width={210} height={105} />
          <p>كوكيز طرية ما تتقاومش، بتتخبز طازة كل يوم.</p>
          <div className="socials">
            <a href="#" aria-label="إنستجرام">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
              </svg>
            </a>
            <a href="#" aria-label="تيك توك">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.3 4.5 5 4.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </a>
            <a href="#" aria-label="فيسبوك">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M14.5 21v-8h2.7l.4-3.2h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6A21 21 0 0 0 15.3 3.5c-2.4 0-4 1.4-4 4.1v2.2H8.6V13h2.7v8" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>
        <div className="footer__cols">
          <div>
            <h4>تسوّق</h4>
            <a href="#menu">المنيو</a>
            <a href="#gifts">الهدايا</a>
            <a href="#menu">بالقطعة</a>
          </div>
          <div>
            <h4>أووي!</h4>
            <a href="#story">حكايتنا</a>
            <a href="#">الفروع</a>
            <a href="#contact">تواصل معانا</a>
          </div>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© ٢٠٢٦ أووي! كل الحقوق محفوظة.</span>
        <span className="footer__made">
          معمولة بحب <Sparkle className="footer__spark" />
        </span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Menu />
        <Story />
        <CTA />
      </main>
      <Footer />
      <Reveal />
    </CartProvider>
  );
}
