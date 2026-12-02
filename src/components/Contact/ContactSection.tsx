import { CONTACT_INFO, type ContactConfig } from './contactData';
import ContactCards from './ContactCards';

interface ContactSectionProps {
  info?: ContactConfig;
}

export default function ContactSection({ info = CONTACT_INFO }: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate w-full scroll-mt-24 overflow-hidden bg-lavender/30 py-16 sm:py-24 md:py-28 lg:py-32 px-6 sm:px-12 lg:px-16 xl:px-24"
    >
      {/* Ambient background glows matching Hero, About & YouTube */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -right-44 top-10 h-[34rem] w-[34rem] rounded-full opacity-35 blur-[135px]"
          style={{ background: 'var(--color-coral)' }}
        />
        <div className="absolute -left-52 bottom-6 h-[34rem] w-[34rem] rounded-full bg-periwinkle/50 blur-[135px]" />
      </div>

      <div className="lg:mx-[2vw] xl:mx-[4vw]">
        <div>
          <p className="text-[0.95rem] md:text-base xl:text-lg 2xl:text-xl font-semibold tracking-wide text-terracotta-dark lg:text-terracotta">
            Get in Touch
          </p>

          <h2
            id="contact-heading"
            className="mt-2.5 font-display text-3xl sm:text-4xl md:text-[2.5rem] xl:text-[2.75rem] font-semibold leading-[1.15] tracking-[-0.02em] text-navy"
          >
            Book a Free Demo Class or Ask a Question
          </h2>

          <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-[1.72] text-steel">
            Reach out on WhatsApp, give a call, or write an email to discuss your child&apos;s class, board, and learning goals.
          </p>
        </div>

        <div className="mt-8 sm:mt-10 lg:mt-12">
          <ContactCards info={info} />
        </div>
      </div>
    </section>
  );
}