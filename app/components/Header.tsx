"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BasketIcon, Chevron, CloseIcon, Leaf, MenuIcon, SearchIcon } from "./Icons";
import { useShop } from "./ShopContext";

const GROUPS: { label: string; items: { label: string; q: string }[] }[] = [
  {
    label: "Daily Wellness",
    items: [
      { label: "Immune defense", q: "immune" },
      { label: "Energy & focus", q: "adaptogen" },
      { label: "Calm & sleep", q: "stress" },
    ],
  },
  {
    label: "Body Protection",
    items: [
      { label: "Antioxidants", q: "antioxidant" },
      { label: "Omega-3", q: "omega" },
      { label: "Vitamin C & D", q: "vitamin" },
    ],
  },
  {
    label: "Gut Health",
    items: [
      { label: "Probiotics", q: "probiotic" },
      { label: "Prebiotic fibre", q: "inulin" },
      { label: "Microbiome support", q: "microbiome" },
    ],
  },
];

const FOCUSABLE = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" aria-label="Ojasva, home" className="inline-flex items-center gap-1.5">
      <Leaf className="h-[22px] w-[22px]" />
      <span className={`text-[26px] font-medium leading-none tracking-[-0.05em] ${light ? "text-white" : "text-ink"}`}>
        ojasva
      </span>
    </a>
  );
}

function NavGroup({ group, onPick }: { group: (typeof GROUPS)[number]; onPick: (q: string) => void }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-3 rounded-full py-1 pl-1 pr-1 text-[13px] text-ink transition-colors hover:bg-black/[0.03]"
      >
        <span className="pl-2">{group.label}</span>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-page ring-1 ring-line">
          <Chevron className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        </span>
      </button>
      {open && (
        <ul
          role="menu"
          className="absolute left-0 top-full z-40 mt-3 w-52 rounded-2xl border border-line bg-white p-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]"
        >
          {group.items.map((it) => (
            <li key={it.q} role="none">
              <a
                role="menuitem"
                href="#products"
                onClick={() => {
                  onPick(it.q);
                  setOpen(false);
                }}
                className="block rounded-xl px-3 py-2.5 text-[14px] text-ink transition-colors hover:bg-page"
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Header() {
  const { count, setQuery } = useShop();
  const [menu, setMenu] = useState(false);
  const [text, setText] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setMenu(false);
    trigger.current?.focus();
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(text.trim());
    setMenu(false);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (!menu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setMenu(false);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [menu, close]);

  const cart = (
    <a
      href="#products"
      aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
      className="flex items-center gap-2 rounded-full py-1 pl-2 pr-1 text-[13px] text-ink transition-colors hover:bg-black/[0.03]"
    >
      <span>
        Cart <sup className="text-[9px]">({count})</sup>
      </span>
      <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white">
        <BasketIcon className="h-4 w-4" />
      </span>
    </a>
  );

  return (
    <header className="relative z-30 mx-auto w-full max-w-[1440px] px-3 pt-3 sm:px-6 sm:pt-4 lg:px-[33px]">
      {/* Desktop */}
      <div className="hidden h-[72px] grid-cols-[1fr_auto_1fr] items-center gap-6 rounded-[20px] bg-white/90 px-5 backdrop-blur lg:grid">
        <nav aria-label="Shop" className="flex items-center gap-3 xl:gap-6">
          {GROUPS.map((g) => (
            <NavGroup key={g.label} group={g} onPick={setQuery} />
          ))}
        </nav>
        <Logo />
        <div className="flex items-center justify-end gap-3 xl:gap-5">
          <form onSubmit={submit} role="search" className="flex items-center gap-2">
            <label className="sr-only" htmlFor="hdr-search">
              Search supplement
            </label>
            <input
              id="hdr-search"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Search supplement"
              className="h-9 w-[130px] bg-transparent text-right text-[13px] text-ink outline-none placeholder:text-ink xl:w-[160px]"
            />
            <button
              type="submit"
              aria-label="Search"
              className="grid h-7 w-7 place-items-center rounded-full bg-page ring-1 ring-line transition-colors hover:bg-white"
            >
              <SearchIcon className="h-3.5 w-3.5" />
            </button>
          </form>
          <span className="flex items-center gap-1 rounded-full bg-page/80 px-2 ring-1 ring-line/60">
            <a href="#top" className="rounded-full px-2 py-2 text-[13px] text-ink">
              Login
            </a>
            {cart}
          </span>
        </div>
      </div>

      {/* Mobile */}
      <div className="flex h-16 items-center justify-between rounded-[18px] bg-white/90 pl-4 pr-2 backdrop-blur lg:hidden">
        <Logo />
        <div className="flex items-center gap-1">
          {cart}
          <button
            ref={trigger}
            type="button"
            aria-label="Open menu"
            aria-expanded={menu}
            onClick={() => setMenu(true)}
            className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-black/[0.04]"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </div>

      {menu && (
        <div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-page px-5 pb-10 pt-4 lg:hidden"
        >
          <div className="flex h-16 items-center justify-between">
            <Logo />
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="grid h-11 w-11 place-items-center rounded-full hover:bg-black/[0.05]"
            >
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>
          <form onSubmit={submit} role="search" className="relative mt-4 flex h-12 items-center">
            <SearchIcon className="pointer-events-none absolute left-4 h-[18px] w-[18px] text-muted" />
            <label className="sr-only" htmlFor="mob-search">
              Search supplement
            </label>
            <input
              id="mob-search"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Search supplement"
              className="h-full w-full rounded-full bg-white pl-11 pr-4 text-[15px] outline-none ring-1 ring-line focus:ring-forest/40"
            />
          </form>
          <div className="mt-8 space-y-7">
            {GROUPS.map((g) => (
              <div key={g.label}>
                <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-muted">{g.label}</p>
                <ul className="mt-2">
                  {g.items.map((it) => (
                    <li key={it.q}>
                      <a
                        href="#products"
                        onClick={() => {
                          setQuery(it.q);
                          setMenu(false);
                        }}
                        className="flex h-14 items-center border-b border-line text-[19px] text-ink"
                      >
                        {it.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
