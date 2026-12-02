import type { CredentialItem } from './aboutData';

interface CredentialsListProps {
  items: CredentialItem[];
}

export default function CredentialsList({ items }: CredentialsListProps) {
  return (
    <div className="mt-1 lg:mt-8 border-t border-navy/10 pt-6 sm:pt-7">
      <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-steel/75">
        Credentials &amp; Background
      </h3>

      <ul className="mt-5 space-y-4">
        {items.map(({ title, detail, icon: Icon }) => (
          <li key={title} className="flex items-start gap-3.5">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-terracotta/12 text-terracotta-dark">
              <Icon size={18} strokeWidth={2} aria-hidden="true" />
            </span>

            <div>
              <p className="text-[1.025rem] font-semibold leading-snug text-navy">
                {title}
              </p>
              <p className="mt-0.5 text-sm sm:text-[0.9375rem] leading-relaxed text-steel/85">
                {detail}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}