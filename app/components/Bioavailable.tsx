import Image from "next/image";
import { ArrowUpRight, Dot } from "./Icons";
import { Reveal } from "./Reveal";

const ROW_ONE = ["Probiotic Complex (50B CFU)", "Adaptogenic Blend", "Vitamin D3", "Omega 3", "Green Tea Extract"];
const ROW_TWO = ["50 Billion CFU Probiotic", "Magnesium Glycinate", "Vitamin C 1000mg", "L-Theanine", "Chlorophyll"];

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[13px] text-ink shadow-[0_6px_20px_-14px_rgba(0,0,0,0.3)] ring-1 ring-black/[0.04] sm:text-[15px]">
      <Dot className="h-2.5 w-2.5" />
      {children}
    </li>
  );
}

export function Bioavailable() {
  return (
    <section className="relative overflow-hidden bg-white pb-16 lg:pb-24">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[150px] bg-cover bg-center sm:h-[200px] lg:h-[260px]"
        style={{
          backgroundImage: "url(/images/moss.webp)",
          maskImage: "linear-gradient(to bottom, #000 60%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 60%, transparent)",
        }}
      />
      <div className="relative mx-auto w-full max-w-[1440px] px-3 pt-16 sm:px-6 sm:pt-24 lg:px-[51px] lg:pt-[7vw]">
        <Reveal>
          <div className="rounded-[22px] bg-[#fafafa] px-5 py-12 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.2)] ring-1 ring-black/[0.04] sm:px-10 sm:py-16 lg:py-[clamp(48px,5vw,80px)]">
            <h2 className="mx-auto max-w-[1050px] text-center text-[clamp(30px,4.3vw,66px)] font-normal leading-[1.08] tracking-[-0.055em] text-ink">
              Bioavailable forms help nutrients reach cells effectively, maximizing benefit.
            </h2>
            <p className="mx-auto mt-6 max-w-[520px] text-center text-[13px] leading-relaxed text-muted">
              Cortisol plays a significant role in immune interactions, often leading to a slowdown in the healing
              process. This hormone, produced by the adrenal gland, rises with stress.
            </p>
            <div className="mt-7 flex justify-center">
              <a
                href="#products"
                className="group inline-flex h-10 items-center gap-2 rounded-full bg-forest px-5 text-[13px] text-white transition-all duration-150 hover:bg-forest-deep active:scale-[0.97]"
              >
                Shop Now
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="mx-auto mt-12 grid max-w-[1000px] gap-3 sm:grid-cols-2 sm:gap-4">
              {[
                { src: "/images/caps-left.jpg", alt: "Five Ojasva capsules in blue, tan, orange, amber and green" },
                { src: "/images/caps-right.jpg", alt: "Five clear capsules with probiotic, powder, oil and herb fills" },
              ].map((c) => (
                <div key={c.src} className="relative aspect-[939/408] overflow-hidden rounded-2xl bg-white">
                  <Image
                    src={c.src}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 1024px) 500px, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <ul className="mx-auto mt-8 flex max-w-[1000px] flex-wrap justify-center gap-2.5">
              {ROW_ONE.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
              {ROW_TWO.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
