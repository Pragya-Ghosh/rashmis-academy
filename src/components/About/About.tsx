import { CREDENTIALS, TEACHING_APPROACH } from './aboutData';
import TeacherPortrait from './TeacherPortrait';
import CredentialsList from './CredentialsList';
import TeachingApproach from './TeachingApproach';

interface AboutProps {
  photoSrc?: string;
}

export default function About({ photoSrc }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate w-full scroll-mt-20 overflow-hidden bg-canvas pt-14 pb-10 sm:pt-20 sm:pb-14 lg:pt-24 lg:pb-16 px-6 sm:px-12 lg:px-16 xl:px-24"
    >
      <div className="lg:mx-[2vw] xl:mx-[4vw]">
        {/* Mobile & Tablet Portrait: Intro -> Portrait -> Credentials
            Tablet Landscape & Desktop (lg+): Portrait left, Intro + Credentials right */}
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-14 xl:gap-x-16 lg:gap-y-0">
          <div className="mx-auto w-full max-w-[34rem] md:max-w-[40rem] text-left lg:mx-0 lg:max-w-none lg:col-span-7 lg:col-start-6 lg:row-start-1">
            <p className="text-[0.95rem] md:text-base xl:text-lg 2xl:text-xl font-semibold tracking-wide text-terracotta-dark lg:text-terracotta">
              About Your Mentor
            </p>

            <h2
              id="about-heading"
              className="mt-2.5 font-display text-3xl sm:text-4xl md:text-[2.5rem] xl:text-[2.75rem] font-semibold leading-[1.15] tracking-[-0.02em] text-navy text-balance"
            >
              Patient Guidance That Turns English Into a Strength
            </h2>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-[1.72] text-steel text-left lg:text-left lg:max-w-[38rem]">
              Many students lose marks in English not from lack of effort, but because grammar rules feel disconnected and literature answers feel vague. At Rashmi&apos;s Academy, every lesson focuses on clear structure, thoughtful reading, and expressive writing—helping students from Classes 5 to 12 walk into exams calm and well-prepared.
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:row-span-2">
            <TeacherPortrait src={photoSrc} />
          </div>

          <div className="mx-auto w-full max-w-[34rem] md:max-w-[40rem] lg:mx-0 lg:max-w-none lg:col-span-7 lg:col-start-6 lg:row-start-2">
            <CredentialsList items={CREDENTIALS} />
          </div>
        </div>

        {/* Hidden on mobile; shown on tablet and desktop */}
        <TeachingApproach pillars={TEACHING_APPROACH} />
      </div>
    </section>
  );
}