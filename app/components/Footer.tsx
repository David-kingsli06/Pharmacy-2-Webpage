import Image from "next/image";
import { ArrowUpRight, InstagramIcon, PlayIcon, XIcon } from "./Icons";
import { Logo } from "./Header";

const COLS = [
  { h: "01 - Shop Our Product", l: ["Immune Collection", "Best Sellers", "Bundle"] },
  { h: "02 - Science", l: ["Our Philosophy", "Ingredient Standards", "Bioavailability"] },
  { h: "03 - Support", l: ["FAQ", "Shipping & Returns", "Track Order"] },
  { h: "04 - Company", l: ["Sustainability", "Careers", "Affiliate Program"] },
  { h: "05 - Legal", l: ["Privacy Policy", "Terms of Service", "Refund Policy"] },
];

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-[#1c2f1c]">
      <Image
        src="/images/footer-moss2.webp"
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-top"
      />
      <div className="relative mx-auto flex min-h-[640px] w-full max-w-[1440px] flex-col justify-end px-3 pb-6 pt-[300px] sm:px-6 lg:min-h-[min(62vw,920px)] lg:px-[51px] lg:pb-[40px] lg:pt-[420px]">
        <div className="overflow-hidden rounded-[18px] bg-white text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]">
          <div className="grid gap-8 p-6 sm:p-8 lg:p-[clamp(24px,2.4vw,34px)]">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
              <Logo />
              <p className="max-w-[330px] text-[11px] leading-relaxed text-muted lg:text-right">
                Boost your immune system with precision and purpose. Incorporate a balanced diet rich in vitamins and
                minerals, stay hydrated, and get regular exercise.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
                {COLS.map((c) => (
                  <div key={c.h}>
                    <p className="text-[11px] font-semibold text-ink">{c.h}</p>
                    <ul className="mt-3 space-y-1.5">
                      {c.l.map((x) => (
                        <li key={x}>
                          <a href="#top" className="text-[11px] text-muted transition-colors hover:text-ink">
                            {x}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
              <ul className="flex gap-2">
                {[
                  { l: "Instagram", i: <InstagramIcon className="h-4 w-4" /> },
                  { l: "X", i: <XIcon className="h-4 w-4" /> },
                  { l: "Video", i: <PlayIcon className="h-4 w-4" /> },
                ].map((s) => (
                  <li key={s.l}>
                    <a
                      href="#top"
                      aria-label={s.l}
                      className="grid h-9 w-9 place-items-center rounded-full bg-forest text-white transition-transform duration-150 hover:-translate-y-0.5 active:scale-95"
                    >
                      {s.i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div
              aria-hidden="true"
              className="flex items-center gap-4 overflow-hidden whitespace-nowrap text-[clamp(26px,4.2vw,64px)] font-normal leading-none tracking-[-0.055em]"
            >
              <span>Built on Science</span>
              <span className="grid h-[0.9em] w-[0.9em] shrink-0 place-items-center rounded-full border border-ink/70 text-[0.5em]">
                <ArrowUpRight className="h-[55%] w-[55%]" />
              </span>
              <span>Grounded in Purpose</span>
              <span className="grid h-[0.9em] w-[0.9em] shrink-0 place-items-center rounded-full border border-ink/70 text-[0.5em]">
                <ArrowUpRight className="h-[55%] w-[55%]" />
              </span>
              <span>2026</span>
            </div>
          </div>
        </div>

        <p className="mt-5 max-w-[760px] text-[11px] leading-relaxed text-white/70">
          These statements have not been evaluated by the FSSAI. Our products are not intended to diagnose, treat, cure or
          prevent any disease. Demo page: licence number, prices, reviews and contact details are placeholders. Made in
          Kanpur, Uttar Pradesh, India. © Amrita
        </p>
      </div>
    </footer>
  );
}
