"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

type CartCtx = { count: number; add: (name: string) => void; last: string | null; bump: number };
const Ctx = createContext<CartCtx>({ count: 0, add: () => {}, last: null, bump: 0 });

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0);
  const [last, setLast] = useState<string | null>(null);
  const [bump, setBump] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const add = useCallback((name: string) => {
    setCount((c) => c + 1);
    setLast(name);
    setBump((b) => b + 1);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setLast(null), 2400);
  }, []);

  return (
    <Ctx.Provider value={{ count, add, last, bump }}>
      {children}
      <div className={`toast ${last ? "is-on" : ""}`} role="status" aria-live="polite">
        <img src="/brand/mascot.svg" alt="" width={36} height={36} />
        <span>
          اتضافت <b>{last}</b> للسلة!
        </span>
      </div>
    </Ctx.Provider>
  );
}

export function CartButton() {
  const { count, bump } = useContext(Ctx);
  const [pop, setPop] = useState(false);
  useEffect(() => {
    if (!bump) return;
    setPop(true);
    const t = setTimeout(() => setPop(false), 450);
    return () => clearTimeout(t);
  }, [bump]);

  return (
    <button className={`cart-btn ${pop ? "is-pop" : ""}`} aria-label={`السلة، فيها ${count} منتج`}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M6 7h12l-1.1 11.2a2 2 0 0 1-2 1.8H9.1a2 2 0 0 1-2-1.8L6 7Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="cart-btn__count">{count.toLocaleString("ar-EG")}</span>
    </button>
  );
}

export function AddButton({ name, label, variant = "round" }: { name: string; label?: string; variant?: "round" | "pill" }) {
  const { add } = useContext(Ctx);
  const [done, setDone] = useState(false);
  return (
    <button
      className={`add-btn add-btn--${variant} ${done ? "is-done" : ""}`}
      aria-label={label ?? `ضيف ${name} للسلة`}
      onClick={() => {
        add(name);
        setDone(true);
        setTimeout(() => setDone(false), 900);
      }}
    >
      {variant === "pill" && <span>{label ?? "ضيف للسلة"}</span>}
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        {done ? (
          <path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        )}
      </svg>
    </button>
  );
}
