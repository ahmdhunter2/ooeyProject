"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AddButton } from "./Cart";

/* Placeholder names / prices: replace with the client's real data. */
const slides = [
  { key: "mix", label: "الأكثر طلباً", name: "البوكس المشكّل", sub: "٣ قطع من كل الطعوم", price: "١٧٥", tone: "yellow" },
  { key: "classic", label: "الأصلية", name: "كلاسيك تشوكلت تشيب", sub: "زبدة بنية وقطع شوكولاتة", price: "٥٥", tone: "lavender" },
  { key: "choc", label: "لعشاق الشوكولاتة", name: "دبل تشوكلت", sub: "كاكاو غامق وشوكولاتة بيضا", price: "٦٥", tone: "lime" },
  { key: "red", label: "طعم الشهر", name: "ريد فيلفت", sub: "شوكولاتة بيضا وغامقة", price: "٦٥", tone: "pink" },
] as const;

const crumbs = [
  { src: "crumb-0", l: 14, t: 30, w: 13, r: -30, d: 0 },
  { src: "crumb-1", l: 84, t: 6, w: 12, r: 25, d: 40 },
  { src: "crumb-2", l: 88, t: 34, w: 10, r: 40, d: 80 },
  { src: "crumb-3", l: 22, t: 8, w: 6, r: 0, d: 20 },
  { src: "crumb-4", l: 78, t: 44, w: 6, r: 0, d: 120 },
  { src: "crumb-5", l: 8, t: 46, w: 4.5, r: 0, d: 60 },
  { src: "crumb-6", l: 95, t: 20, w: 4, r: 0, d: 100 },
];

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      {/* RTL: "next" points left */}
      <path
        d={dir === "next" ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Hero() {
  const [i, setI] = useState(0);
  const [ready, setReady] = useState(false);
  const paused = useRef(false);
  const touched = useRef(false);

  const go = useCallback((n: number, user = true) => {
    if (user) touched.current = true;
    setI((n + slides.length) % slides.length);
  }, []);

  // intro finishes ~2.9s; then allow slide transitions + autoplay
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setReady(true), reduce ? 0 : 2900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const id = setInterval(() => {
      if (!paused.current && !touched.current && document.visibilityState === "visible") {
        setI((v) => (v + 1) % slides.length);
      }
    }, 5200);
    return () => clearInterval(id);
  }, [ready]);

  const s = slides[i];

  return (
    <section
      className={`hx ${ready ? "is-ready" : ""}`}
      data-slide={s.key}
      aria-roledescription="carousel"
      aria-label="منتجات أووي"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="hx__bg" aria-hidden="true" />

      <div className="container hx__wrap">
        <div className="hx__card">
          <svg className="hx__pillow" viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">
            <path d="M46 64C300 10 700 10 954 64Q1000 74 1000 122V398Q1000 446 954 456C700 510 300 510 46 456Q0 446 0 398V122Q0 74 46 64Z" />
          </svg>

          {/* curved headline */}
          <h1 className="hx__title">
            <span className="sr-only">معمولة عشان تقول أووي!</span>
            <span className="hx__title-m" aria-hidden="true">
              معمولة عشان
              <br />
              تقول <span>أووي!</span>
            </span>
            <svg viewBox="0 24 1200 262" aria-hidden="true">
              <defs>
                <path id="hx-arc" d="M40 268 Q600 40 1160 268" />
              </defs>
              <text>
                <textPath href="#hx-arc" startOffset="50%" textAnchor="middle">
                  معمولة عشان تقول أووي!
                </textPath>
              </text>
            </svg>
            <span className="sticker sticker--pink">طرية</span>
            <span className="sticker sticker--yellow">غنية</span>
          </h1>

          <div className="hx__copy">
            <p>
              كوكيز طرية <br />
              بتتخبز طازة <br />
              كل يوم بحب
            </p>
            <a href="#menu" className="btn hx__cta">
              اطلب دلوقتي
            </a>
          </div>

          {/* product stage */}
          <div className="hx__stage">
            <div className="hx__stage-inner">
              <img className="hx__box hx__box--closed" src="/images/hero/box-closed.webp" alt="" />
              <img className="hx__box hx__box--back" src="/images/hero/box-open.webp" alt="" />

              <div className="hx__burst" aria-hidden="true">
                {Array.from({ length: 8 }).map((_, k) => (
                  <i key={k} style={{ ["--a" as string]: `${k * 45 - 90}deg`, ["--k" as string]: k }} />
                ))}
              </div>

              {crumbs.map((c) => (
                <span
                  key={c.src}
                  className="crumb"
                  style={{
                    ["--l" as string]: c.l,
                    ["--t" as string]: c.t,
                    ["--w" as string]: c.w,
                    ["--r" as string]: `${c.r}deg`,
                    ["--d" as string]: `${c.d}ms`,
                  }}
                >
                  <img src={`/images/hero/${c.src}.webp`} alt="" />
                </span>
              ))}

              {/* fixed floating stack: bottom → top */}
              <span className="ck ck--classic">
                <img src="/images/hero/cookie-classic.webp" alt="كوكي كلاسيك تشوكلت تشيب" />
              </span>
              <span className="ck ck--choc">
                <img src="/images/hero/cookie-choc.webp" alt="كوكي دبل تشوكلت" />
              </span>
              <span className="ck ck--red">
                <img src="/images/hero/cookie-red.webp" alt="كوكي ريد فيلفت" />
              </span>

              <img className="hx__box hx__box--front" src="/images/hero/box-front.webp" alt="علبة أووي مفتوحة والكوكيز طالعة منها" />
            </div>
          </div>

          <div className={`hx__tag tone-${s.tone}`} key={s.key} aria-live="polite">
            <span className="hx__tag-label">{s.label}</span>
            <b className="hx__tag-price">
              {s.price}
              <small>ج.م</small>
            </b>
            <span className="hx__tag-name">{s.name}</span>
            <span className="hx__tag-sub">{s.sub}</span>
            <AddButton name={s.name} />
          </div>
        </div>

        <div className="hx__controls">
          <button className="hx__arrow hx__arrow--prev" onClick={() => go(i - 1)} aria-label="المنتج اللي قبله">
            <Arrow dir="prev" />
          </button>
          <div className="hx__dots" role="tablist" aria-label="اختار المنتج">
            {slides.map((sl, k) => (
              <button
                key={sl.key}
                role="tab"
                aria-selected={k === i}
                aria-label={sl.name}
                className={k === i ? "is-on" : ""}
                onClick={() => go(k)}
              />
            ))}
          </div>
          <button className="hx__arrow hx__arrow--next" onClick={() => go(i + 1)} aria-label="المنتج اللي بعده">
            <Arrow dir="next" />
          </button>
        </div>
      </div>
    </section>
  );
}
