import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#index' },
  { label: 'About', href: '#about' },
  { label: 'Videos', href: '#videos' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState<boolean>(false);
  const [active, setActive] = useState<string>(NAV_LINKS[0].href);

  // Highlight the link for whichever section is currently in view
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.href.slice(1))).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const linkClasses = (href: string) =>
    `block rounded-full transition-colors duration-200 ${
      active === href
        ? 'bg-[#C85A32]/12 text-[#C85A32]'
        : 'text-[#334155] hover:bg-[#1E2B45]/5 hover:text-[#1E2B45]'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-30 px-6 pt-10 sm:pt-12 lg:pt-14 flex flex-col items-end md:items-center pointer-events-none">
      {/* Desktop: floating pill */}
      <nav
        aria-label="Main"
        className="pointer-events-auto hidden md:block rounded-full border border-white/70 bg-white/60 backdrop-blur-xl p-1.5 shadow-[0_10px_30px_-14px_rgba(30,43,69,0.3)]"
      >
        <ul className="flex items-center gap-1 text-[18px] font-medium">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setActive(link.href)}
                aria-current={active === link.href ? 'true' : undefined}
                className={`${linkClasses(link.href)} px-6 py-2.5`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile: round toggle + dropdown card */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="pointer-events-auto md:hidden flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white/60 backdrop-blur-xl text-[#1E2B45] shadow-[0_10px_30px_-14px_rgba(30,43,69,0.3)] cursor-pointer"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <ul
          id="mobile-menu"
          className="pointer-events-auto md:hidden mt-3 w-56 rounded-2xl border border-white/70 bg-white/85 backdrop-blur-xl p-2 shadow-[0_16px_40px_-16px_rgba(30,43,69,0.35)] flex flex-col text-[17px] font-medium"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => {
                  setActive(link.href);
                  setOpen(false);
                }}
                aria-current={active === link.href ? 'true' : undefined}
                className={`${linkClasses(link.href)} rounded-xl px-4 py-3`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}