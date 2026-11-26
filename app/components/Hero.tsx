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
      <div className="container hx__wrap">
        <div className="hx__card">
          <svg className="hx__pillow" viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">
            <path d="M40 42C300 14 700 14 960 42Q1000 47 1000 90V430Q1000 473 960 478C700 506 300 506 40 478Q0 473 0 430V90Q0 47 40 42Z" />
          </svg>

          {/* curved headline */}
          <h1 className="hx__title">
            <span className="sr-only">معمولة عشان تقول أووي!</span>
            <span className="hx__title-m" aria-hidden="true">
              معمولة عشان
              <br />
              تقول <span>أووي!</span>
            </span>
            <svg viewBox="0 72 1200 228" aria-hidden="true">
              <defs>
                <path id="hx-arc" d="M60 250 Q600 110 1140 250" />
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
            <span className="hx__eyebrow">مخبوزة طازة كل يوم</span>
            <p className="hx__lead">
              كوكيز طرية من جوه،
              <br />
              مقرمشة من بره.
            </p>
            <p className="hx__sub">زبدة طبيعية وشوكولاتة بلجيكي، بتتخبز كل صبح وبتوصلك لحد باب البيت.</p>
            <div className="hx__actions">
              <a href="#menu" className="btn hx__cta">
                اطلب دلوقتي
              </a>
              <a href="#menu" className="hx__link">
                المنيو
              </a>
            </div>
          </div>

          {/* product stage */}
          <div className="hx__stage">
            <div className="hx__stage-inner">
              <img className="hx__box hx__box--closed" src="/images/hero/box-closed.webp" alt="" />
              <img className="hx__box hx__box--back" src="/images/hero/box-open.webp" alt="" />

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

          <div className="hx__tag" key={s.key} aria-live="polite">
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
