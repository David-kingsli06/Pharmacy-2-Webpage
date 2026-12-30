import Image from "next/image";
import { Reveal } from "./Reveal";

export function Trusted() {
  return (
    <section aria-labelledby="trusted-title" className="bg-white pb-20 lg:pb-32">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[51px]">
        <Reveal>
          <div className="relative">
            <h2
              id="trusted-title"
              className="text-[clamp(38px,6.4vw,92px)] font-normal leading-[1.02] tracking-[-0.06em] text-ink"
            >
              Trusted by Those Who
              <span className="block text-right">Value Their Health</span>
            </h2>
            <p className="mt-6 flex items-start justify-between gap-6 text-[12px] text-ink lg:absolute lg:right-0 lg:top-2 lg:mt-0 lg:max-w-[300px] lg:gap-4">
              <span className="whitespace-nowrap">
                <span className="text-muted">{"//"}</span> Trusted by 2K people
              </span>
              <span className="max-w-[110px] text-[11px] leading-tight text-muted">From various age and profession</span>
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          <Reveal>
            <figure>
              <figcaption className="mb-4">
                <p className="text-[clamp(18px,1.6vw,24px)] tracking-[-0.03em]">Adaptogen</p>
                <p className="text-[13px] text-muted">Gut &amp; Microbiome Support</p>
              </figcaption>
              <div className="relative aspect-[783/618] overflow-hidden rounded-2xl bg-[#f1f1f0]">
                <Image
                  src="/images/rev-adapt.jpg"
                  alt="A hand holding an Amrita Adaptogen and Mineral Blend bottle"
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
            </figure>
          </Reveal>

          <Reveal delay={80}>
            <figure>
              <figcaption className="mb-4">
                <p className="text-[12px] font-medium text-ink">Review</p>
                <blockquote className="mt-2 max-w-[330px] text-[12px] leading-relaxed text-muted">
                  I’ve tried many immune supplements, but most felt generic. This formulation feels intentional and has
                  improved my energy and resilience.
                </blockquote>
              </figcaption>
              <div className="relative aspect-[783/468] overflow-hidden rounded-2xl bg-[#f1f1f0]">
                <Image
                  src="/images/rev-caps.jpg"
                  alt="Two red softgel capsules held between thumb and fingers"
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-5 text-[13px] font-medium text-ink">
                Vikram Srivastava
                <span className="block text-[12px] font-normal text-muted">Software Engineer, Lucknow</span>
              </p>
            </figure>
          </Reveal>

          <Reveal delay={160}>
            <figure className="sm:col-span-2 lg:col-span-1">
              <div className="relative aspect-[783/504] overflow-hidden rounded-2xl bg-[#f1f1f0]">
                <Image
                  src="/images/rev-hands.jpg"
                  alt="Hands pouring an Amrita capsule from a brown bottle into a palm"
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
              <blockquote className="mt-6 max-w-[380px] text-[clamp(16px,1.4vw,20px)] leading-[1.3] tracking-[-0.03em] text-ink">
                I’ve used various immune boosters, but this one stands out and really energizes me.
              </blockquote>
              <p className="mt-5 text-[13px] font-medium text-ink">
                Ananya Mishra
                <span className="block text-[12px] font-normal text-muted">Designer, Kanpur</span>
              </p>
            </figure>
          </Reveal>
        </div>
        <p className="mt-10 text-[11px] text-muted">Sample reviews for demonstration.</p>
      </div>
    </section>
  );
}
