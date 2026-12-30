"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Chevron, CloseIcon, Dot } from "./Icons";
import { Reveal } from "./Reveal";
import { useShop } from "./ShopContext";

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  desc: string;
  tags: string[];
  img: string;
  alt: string;
  benefit: string;
  ingredient: string;
  form: string;
  keywords: string;
};

const PRODUCTS: Product[] = [
  {
    id: "probio",
    name: "ProBio Shield™",
    category: "Immune Booster",
    price: 1499,
    desc: "A probiotic blend that supports the gut-immune axis, where most immune activity starts.",
    tags: ["50B CFU", "Inulin", "Vitamin D3"],
    img: "/images/prod-probio-v2.jpg",
    alt: "Navy ProBio Shield supplement bottle with a silver cap",
    benefit: "Daily immune defense",
    ingredient: "Probiotic",
    form: "Capsule",
    keywords: "probiotic gut immune inulin vitamin d3 capsule",
  },
  {
    id: "citrus",
    name: "Citrus Guard™",
    category: "Stress-Linked Immunity",
    price: 1299,
    desc: "Vitamin C with zinc to support immune cells through demanding, stressful weeks.",
    tags: ["Vitamin C", "1000 IU", "Vitamin D3"],
    img: "/images/prod-citrus-v2.jpg",
    alt: "Deep red Citrus Guard supplement bottle with a silver cap",
    benefit: "Stress-linked immunity",
    ingredient: "Vitamin C",
    form: "Capsule",
    keywords: "vitamin c d3 zinc stress immune citrus capsule",
  },
  {
    id: "adapt",
    name: "Adaptogen & Mineral Blend™",
    category: "Gut & Microbiome Support",
    price: 1699,
    desc: "Ashwagandha with zinc and vitamin D3 to support calm energy and gut-immune balance.",
    tags: ["Ashwagandha", "Zinc", "Vitamin D3"],
    img: "/images/prod-adapt-v2.jpg",
    alt: "Brown Adaptogen and Mineral Blend supplement bottle with a silver cap",
    benefit: "Gut & microbiome",
    ingredient: "Ashwagandha",
    form: "Capsule",
    keywords: "adaptogen ashwagandha zinc vitamin d3 microbiome gut stress capsule",
  },
  {
    id: "omega",
    name: "Omega 3 Premium™",
    category: "Cellular Antioxidant Support",
    price: 1399,
    desc: "Purified fish oil rich in EPA and DHA to support cells and everyday heart wellness.",
    tags: ["600 mg EPA", "400 mg DHA"],
    img: "/images/prod-omega-v2.jpg",
    alt: "Black Omega 3 Premium supplement bottle with a silver cap",
    benefit: "Antioxidant support",
    ingredient: "Omega-3",
    form: "Softgel",
    keywords: "omega epa dha antioxidant cell softgel fish oil",
  },
];

const BENEFITS = ["All benefits", "Daily immune defense", "Stress-linked immunity", "Gut & microbiome", "Antioxidant support"];
const INGREDIENTS = ["All ingredients", "Probiotic", "Vitamin C", "Ashwagandha", "Omega-3"];
const FORMS = ["All formulations", "Capsule", "Softgel"];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function Select({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="min-w-0 flex-1">
      <label htmlFor={id} className="block text-[12px] font-medium text-ink">
        {label}
      </label>
      <div className="relative mt-3">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-full cursor-pointer appearance-none truncate bg-transparent pr-8 text-[13px] text-muted outline-none focus-visible:text-ink"
        >
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-0 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-page ring-1 ring-line">
          <Chevron className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}

function AddButton({ id }: { id: string }) {
  const { add } = useShop();
  const [done, setDone] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (t.current) clearTimeout(t.current);
  }, []);
  return (
    <button
      type="button"
      onClick={() => {
        add(id);
        setDone(true);
        if (t.current) clearTimeout(t.current);
        t.current = setTimeout(() => setDone(false), 1600);
      }}
      className="group inline-flex h-10 items-center gap-2 rounded-full bg-[#e9eae6] px-4 text-[13px] text-ink transition-all duration-150 hover:bg-[#dfe1db] active:scale-[0.97]"
    >
      <span aria-live="polite">{done ? "Added ✓" : "Add to Cart"}</span>
      {!done && (
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </button>
  );
}

export function Products() {
  const { query, setQuery } = useShop();
  const [benefit, setBenefit] = useState(BENEFITS[0]);
  const [ingredient, setIngredient] = useState(INGREDIENTS[0]);
  const [form, setForm] = useState(FORMS[0]);
  const [applied, setApplied] = useState({ benefit: BENEFITS[0], ingredient: INGREDIENTS[0], form: FORMS[0] });

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (applied.benefit === BENEFITS[0] || p.benefit === applied.benefit) &&
        (applied.ingredient === INGREDIENTS[0] || p.ingredient === applied.ingredient) &&
        (applied.form === FORMS[0] || p.form === applied.form) &&
        (!q || `${p.name} ${p.category} ${p.keywords}`.toLowerCase().includes(q)),
    );
  }, [applied, query]);

  const filtered = applied.benefit !== BENEFITS[0] || applied.ingredient !== INGREDIENTS[0] || applied.form !== FORMS[0] || query;
  const reset = () => {
    setBenefit(BENEFITS[0]);
    setIngredient(INGREDIENTS[0]);
    setForm(FORMS[0]);
    setApplied({ benefit: BENEFITS[0], ingredient: INGREDIENTS[0], form: FORMS[0] });
    setQuery("");
  };

  return (
    <section id="products" className="scroll-mt-4 bg-white pb-16 pt-6 lg:pb-28">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[51px]">
        <Reveal>
          <p className="flex items-center gap-2 text-[11px] text-ink">
            <Dot className="h-2.5 w-2.5" /> Our best seller products
            <span aria-hidden="true" className="ml-1 inline-block h-3 w-3 rounded-full bg-forest/80" />
          </p>
          <h2 className="mt-3 text-[clamp(40px,6.8vw,100px)] font-normal leading-[1] tracking-[-0.06em] text-ink">
            Amrita’s Supplements
          </h2>
        </Reveal>

        <Reveal delay={60}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setApplied({ benefit, ingredient, form });
            }}
            className="mt-8 flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)] ring-1 ring-black/[0.04] sm:p-6 lg:flex-row lg:items-end lg:gap-8"
          >
            <div className="grid flex-1 gap-5 sm:grid-cols-3 lg:gap-8">
              <Select id="f-benefit" label="Filter by Benefit" value={benefit} options={BENEFITS} onChange={setBenefit} />
              <Select id="f-ing" label="Key Ingredients" value={ingredient} options={INGREDIENTS} onChange={setIngredient} />
              <Select id="f-form" label="Formulation Type" value={form} options={FORMS} onChange={setForm} />
            </div>
            <button
              type="submit"
              className="h-11 rounded-full bg-forest px-8 text-[14px] text-white transition-all duration-150 hover:bg-forest-deep active:scale-[0.97]"
            >
              Discover
            </button>
          </form>
        </Reveal>

        {filtered && (
          <p className="mt-6 flex flex-wrap items-center gap-3 text-[13px] text-muted" aria-live="polite">
            Showing {list.length} of {PRODUCTS.length} supplements
            {query && <span className="rounded-full bg-page px-3 py-1 text-ink">“{query}”</span>}
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-ink underline-offset-4 hover:underline"
            >
              <CloseIcon className="h-3.5 w-3.5" /> Clear filters
            </button>
          </p>
        )}

        {list.length === 0 ? (
          <div className="mt-14 rounded-2xl bg-page px-6 py-16 text-center">
            <p className="text-[20px] tracking-[-0.03em]">No supplement matches those filters yet.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 h-10 rounded-full bg-forest px-5 text-[13px] text-white hover:bg-forest-deep"
            >
              Show all supplements
            </button>
          </div>
        ) : (
          <ul className="mt-12 grid gap-x-10 gap-y-14 lg:grid-cols-2 xl:gap-x-16">
            {list.map((p, i) => (
              <li key={p.id}>
                <Reveal delay={i * 60}>
                  <article>
                    <p className="text-[clamp(16px,1.3vw,19px)] tracking-[-0.03em] text-ink">{p.category}</p>
                    <div className="mt-5 grid gap-5 sm:grid-cols-[minmax(0,0.9fr)_1.1fr]">
                      <div className="relative aspect-[498/576] overflow-hidden rounded-2xl bg-[#f6f6f6]">
                        <Image
                          src={p.img}
                          alt={p.alt}
                          fill
                          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 90vw"
                          className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                        />
                      </div>
                      <div className="flex flex-col">
                        <h3 className="text-[clamp(17px,1.4vw,21px)] font-normal leading-tight tracking-[-0.03em]">
                          {p.name}
                        </h3>
                        <p className="mt-1 text-[clamp(17px,1.4vw,21px)] tracking-[-0.03em]">{inr(p.price)}</p>
                        <p className="mt-3 text-[13px] leading-relaxed text-muted">{p.desc}</p>
                        <ul className="mt-5 grid grid-flow-col auto-cols-fr gap-2">
                          {p.tags.map((t) => (
                            <li
                              key={t}
                              className="truncate rounded-md border border-line px-2 py-1.5 text-center text-[11px] text-ink"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                          <a
                            href="#top"
                            className="group inline-flex h-10 items-center gap-2 rounded-full bg-forest px-4 text-[13px] text-white transition-all duration-150 hover:bg-forest-deep active:scale-[0.97]"
                          >
                            Shop Now
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                          <AddButton id={p.id} />
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
