import Image from "next/image";
import { Header } from "./Header";
import { ArrowUpRight, CheckDot, Capsule } from "./Icons";

const CHIPS = ["Vegan capsule", "Non-GMO", "No artificial fillers"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-page pb-12 sm:pb-16 lg:pb-20">
      {/* bottle neck peeking behind the card */}
      <Image
        src="/images/hero-neck.webp"
        alt=""
        width={1035}
        height={186}
        priority
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[62px] z-0 w-[min(60vw,760px)] max-w-none -translate-x-1/2 lg:top-[70px]"
      />
      {/* moss under the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[70px] bg-cover bg-center sm:h-[90px] lg:h-[110px]"
        style={{
          backgroundImage: "url(/images/moss.webp)",
          maskImage: "linear-gradient(to top, #000 55%, transparent)",
          WebkitMaskImage: "linear-gradient(to top, #000 55%, transparent)",
        }}
      />

      <Header />

      <div className="relative z-10 mx-auto mt-4 w-full max-w-[1440px] px-3 sm:px-6 lg:mt-[4.2vw] lg:px-[51px]">
        <div className="grid overflow-hidden rounded-[22px] bg-white shadow-[0_40px_90px_-40px_rgba(0,0,0,0.25)] lg:min-h-[min(52vw,770px)] lg:grid-cols-2">
          {/* Copy */}
          <div className="flex flex-col justify-between gap-12 p-6 sm:p-9 lg:p-[clamp(28px,3.4vw,50px)]">
            <h1 className="rise text-[clamp(44px,6.4vw,92px)] font-medium leading-[1.02] tracking-[-0.055em] text-ink">
              Restored
              <br />
              Your Natural
              <br />
              Defense
            </h1>

            <div className="rise" style={{ animationDelay: "120ms" }}>
              <span className="inline-flex h-8 items-center gap-2 rounded-full border border-line bg-white px-3 text-[12px] text-ink">
                Immune Supplement
                <span aria-hidden="true" className="h-3.5 w-2 rounded-[3px] bg-forest" />
              </span>
              <p className="mt-4 max-w-[520px] text-[clamp(20px,2vw,28px)] font-normal leading-[1.3] tracking-[-0.03em] text-ink">
                Strengthen your immune system with precision and purpose
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-14">
                <div>
                  <p className="text-[11px] text-muted">Starting from</p>
                  <p className="text-[clamp(26px,2.4vw,34px)] font-normal leading-none tracking-[-0.04em]">₹1,299</p>
                </div>
                <a
                  href="#products"
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-forest px-5 text-[14px] text-white transition-all duration-150 hover:bg-forest-deep active:scale-[0.97]"
                >
                  Shop Now
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <p className="max-w-[200px] text-[11px] leading-snug text-muted">
                  Free shipping across Uttar Pradesh. Pay by UPI, card or cash on delivery.
                </p>
              </div>
            </div>
          </div>

          {/* Product panel */}
          <div className="relative min-h-[420px] bg-[#f6f6f6] lg:min-h-0">
            <Image
              src="/images/hero-panel-a.webp"
              alt="Amrita Calm Immunity supplement bottle with fresh green tea leaves"
              width={1290}
              height={1317}
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="absolute inset-x-0 top-0 mx-auto h-[calc(100%-70px)] w-auto max-w-full object-contain"
            />

            <div className="bob absolute right-[15%] top-[36%] w-[118px] rounded-2xl bg-white p-2 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)] ring-1 ring-black/5 sm:w-[132px] lg:w-[clamp(110px,10vw,148px)]">
              <div className="grid place-items-center rounded-xl bg-[#f6f8f2] py-2">
                <Capsule className="h-[74px] w-auto" />
              </div>
              <p className="mt-1.5 text-[10px] leading-tight text-ink">
                Hero ingredient
                <br />
                <span className="font-medium">L-Theanine</span>
              </p>
            </div>

            <ul className="absolute inset-x-3 bottom-4 flex flex-wrap justify-center gap-2 sm:inset-x-5 lg:bottom-6">
              {CHIPS.map((c) => (
                <li
                  key={c}
                  className="flex h-9 items-center gap-2 rounded-full bg-white pl-3 pr-1.5 text-[12px] text-ink shadow-[0_6px_20px_-12px_rgba(0,0,0,0.3)] ring-1 ring-black/[0.04] sm:text-[13px]"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-forest/60" />
                  {c}
                  <CheckDot className="h-5 w-5" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
