import type { ApproachPillar } from './aboutData';

interface TeachingApproachProps {
  pillars: ApproachPillar[];
}

export default function TeachingApproach({ pillars }: TeachingApproachProps) {
  return (
    <div className="hidden md:block mt-16 md:mt-20 lg:mt-24">
      <div className="max-w-[38rem]">
        <p className="text-[0.95rem] md:text-base xl:text-lg 2xl:text-xl font-semibold tracking-wide text-terracotta-dark lg:text-terracotta">
          Teaching Approach
        </p>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.02em] text-navy text-balance">
          How Every Class Is Structured
        </h3>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-4 lg:gap-7">
        {pillars.map(({ step, title, description, icon: Icon }) => (
          <article
            key={step}
            className="flex flex-col justify-between rounded-2xl border border-white/80 bg-white/65 p-6 md:p-5 lg:p-7 backdrop-blur-xl shadow-[0_18px_40px_-22px_rgba(30,43,69,0.2)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-terracotta/12 text-terracotta-dark">
                  <Icon size={20} strokeWidth={2} aria-hidden="true" />
                </span>

                <span className="font-brand text-xs font-bold tracking-[0.2em] text-navy/35">
                  {step}
                </span>
              </div>

              <h4 className="mt-5 font-display text-lg lg:text-xl font-semibold leading-snug text-navy">
                {title}
              </h4>

              <p className="mt-2.5 text-[0.9375rem] lg:text-[0.96875rem] leading-[1.7] text-steel text-pretty">
                {description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}