import Image from "next/image";
import { Reveal } from "./Reveal";

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="relative overflow-hidden bg-white pt-12 sm:pt-16 lg:pt-[4.6vw]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[6.2%]">
        <Reveal>
          <h2
            id="intro-title"
            className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[clamp(34px,4.5vw,66px)] font-normal leading-[1.1] tracking-[-0.055em] text-ink lg:flex-nowrap"
          >
            <span>A modern</span>
            <figure className="relative flex shrink-0 flex-col">
              <Image
                src="/images/mini-bottle-cut2.webp"
                alt="Amrita Calm Immunity bottle"
                width={280}
                height={472}
                sizes="(min-width: 1024px) 150px, 100px"
                className="h-[clamp(120px,15vw,215px)] w-auto"
              />
              <figcaption className="absolute left-[-30%] top-full mt-2 whitespace-nowrap text-[11px] font-normal leading-tight tracking-normal text-ink sm:text-[12px]">
                Calm Immunity
                <span className="block text-muted">Magnesium daily booster</span>
              </figcaption>
            </figure>
            <span className="w-full text-right sm:w-auto lg:text-left">immune system formulation</span>
          </h2>
        </Reveal>

        <div
          aria-hidden="true"
          className="pointer-events-none -mb-[1.6vw] mt-14 flex h-[11vw] select-none justify-end overflow-hidden sm:mt-12 lg:-mt-[1.5vw]"
        >
          <p className="pr-[0.5vw] text-[clamp(84px,14.2vw,205px)] font-normal leading-[0.9] tracking-[-0.075em] text-ink">amrita</p>
        </div>
      </div>
    </section>
  );
}
