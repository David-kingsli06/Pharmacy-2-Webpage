import Image from "next/image";
import { ArrowUpRight, CheckDot, Dot } from "./Icons";
import { Reveal } from "./Reveal";

function Item({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center justify-between gap-3 text-[12px] text-ink sm:text-[13px]">
      <span className="flex items-center gap-2.5">
        <Dot className="h-2.5 w-2.5 shrink-0" />
        {children}
      </span>
      <CheckDot className="h-4 w-4 shrink-0" />
    </li>
  );
}

const PHOTOS = [
  {
    src: "/images/photo-jar-a-v2.jpg",
    alt: "A hand twisting the silver cap of an Amrita Calm Immunity jar",
    t: "Absorption Defines Impact",
    d: "Bioavailable forms ensure nutrients reach cells effectively.",
  },
  {
    src: "/images/photo-jar-b-v2.jpg",
    alt: "A hand holding an Amrita jar while another drops a capsule in",
    t: "Diets often fail needs.",
    d: "Soil depletion and processing lower essential micronutrients.",
  },
];

export function Exposed() {
  return (
    <section className="relative z-10 bg-white pb-12 lg:pb-16">
      <div className="mx-auto w-full max-w-[1440px] px-3 sm:px-6 lg:px-[51px]">
        <Reveal>
          <div className="grid gap-x-5 gap-y-8 rounded-[22px] bg-white p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.22)] ring-1 ring-black/[0.04] sm:grid-cols-2 sm:p-7 lg:grid-cols-4 lg:p-[clamp(20px,2.2vw,32px)]">
            <div className="flex flex-col">
              <h3 className="max-w-[230px] text-[clamp(15px,1.25vw,18px)] font-normal leading-[1.2] tracking-[-0.025em]">
                Your immune system is constantly exposed.
              </h3>
              <p className="mt-2.5 max-w-[230px] text-[11px] leading-relaxed text-muted sm:text-[12px]">
                Pollution and processed foods increase stress on defenses.
              </p>
              <ul className="mt-7 space-y-[18px] lg:mt-9 lg:max-w-[240px]">
                <Item>Environmental load</Item>
                <Item>Nutrient deficiencies</Item>
                <Item>Increased productivity</Item>
              </ul>
              <a
                href="#products"
                className="group mt-8 inline-flex h-9 w-fit items-center gap-2 rounded-full bg-forest px-4 text-[12px] text-white transition-all duration-150 hover:bg-forest-deep active:scale-[0.97] lg:mt-auto"
              >
                Explore ingredients
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="flex flex-col lg:pt-[18%]">
              <h3 className="max-w-[230px] text-[clamp(15px,1.25vw,18px)] font-normal leading-[1.2] tracking-[-0.025em]">
                Chronic stress reshapes immune signaling.
              </h3>
              <p className="mt-2.5 max-w-[230px] text-[11px] leading-relaxed text-muted sm:text-[12px]">
                Cortisol affects immune communication, hindering recovery.
              </p>
              <ul className="mt-6 lg:max-w-[240px]">
                <Item>The stress response</Item>
              </ul>
            </div>

            {PHOTOS.map((p) => (
              <figure key={p.t} className="flex flex-col">
                <div className="relative aspect-[564/591] overflow-hidden rounded-xl bg-[#f3f5f1]">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-4">
                  <p className="text-[clamp(13px,1.05vw,15px)] tracking-[-0.02em] text-ink">{p.t}</p>
                  <p className="mt-1.5 max-w-[230px] text-[11px] leading-relaxed text-muted sm:text-[12px]">{p.d}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
