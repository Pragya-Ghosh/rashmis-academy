import { useEffect, useState, type MouseEvent } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Home,
  Mail,
  Menu,
  PlayCircle,
  X,
  type LucideIcon,
} from 'lucide-react';
import logo from '../assets/logo.png';

interface NavLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'About', href: '#about', icon: BookOpen },
  { label: 'Videos', href: '#videos', icon: PlayCircle },
  { label: 'Contact', href: '#contact', icon: Mail },
];

const CONTACT_HREF = '#contact';
const INLINE_LINKS = NAV_LINKS.filter((l) => l.href !== CONTACT_HREF);

function resolveTarget(href: string): HTMLElement | null {
  if (href === '#home') {
    return (
      document.getElementById('home') ??
      document.getElementById('index') ??
      document.querySelector('main > section')
    );
  }
  return document.getElementById(href.slice(1));
}

export default function Navbar() {
  const [open, setOpen] = useState<boolean>(false);
  const [active, setActive] = useState<string>(NAV_LINKS[0].href);
  const [scrolled, setScrolled] = useState<boolean>(false);

  // Solid paper bar on scroll + reliable scroll-spy across all sections
  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      ticking = false;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      const targets = NAV_LINKS.map((link) => ({
        href: link.href,
        el: resolveTarget(link.href),
      })).filter((item): item is { href: string; el: HTMLElement } => item.el !== null);

      if (targets.length === 0) return;

      if (scrollY < 100) {
        setActive(NAV_LINKS[0].href);
        return;
      }

      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActive(targets[targets.length - 1].href);
        return;
      }

      const triggerY = window.innerHeight * 0.35;
      let current = NAV_LINKS[0].href;

      for (const { href, el } of targets) {
        if (el.getBoundingClientRect().top <= triggerY) {
          current = href;
        }
      }

      setActive(current);
    };

    const onScrollOrResize = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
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

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth';

    if (href === '#home') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior });
      setActive('#home');
      setOpen(false);
      return;
    }

    const target = resolveTarget(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior, block: 'start' });
    }

    setActive(href);
    setOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 px-6 sm:px-12 lg:px-16 xl:px-24 flex flex-col transition-all duration-300 ${
          scrolled
            ? 'pointer-events-auto py-2 lg:py-2.5 bg-paper border-b-[1.5px] border-navy/25'
            : 'pointer-events-none pt-2 sm:pt-3 lg:pt-4 xl:pt-5'
        }`}
      >
        <div className="w-full flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand logo and wordmark aligned with page sections */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="pointer-events-auto lg:ml-[2vw] xl:ml-[4vw] inline-flex items-center gap-2 sm:gap-3 lg:gap-6 font-brand uppercase text-navy"
          >
            <img
              src={logo}
              alt=""
              aria-hidden="true"
              className={`object-contain mix-blend-multiply shrink-0 transition-all duration-300 ${
                scrolled
                  ? '-ml-1 h-10 w-10 sm:h-11 sm:w-11 lg:-ml-1.5 lg:h-14 lg:w-14'
                  : '-ml-1.5 h-12 w-12 sm:h-14 sm:w-14 lg:-ml-2.5 lg:h-24 lg:w-24 xl:-ml-3 xl:h-28 xl:w-28'
              }`}
            />
            <span className="flex flex-col leading-[1.1]">
              <span
                className={`font-bold tracking-[0.12em] transition-all duration-300 ${
                  scrolled
                    ? 'text-base sm:text-lg lg:text-xl'
                    : 'text-lg sm:text-xl lg:text-3xl xl:text-[2.15rem]'
                }`}
              >
                Rashmi&apos;s
              </span>
              <span
                className={`font-semibold tracking-[0.34em] text-navy/80 transition-all duration-300 ${
                  scrolled
                    ? 'text-[0.65rem] sm:text-[0.7rem] lg:text-xs'
                    : 'text-[0.7rem] sm:text-xs lg:text-base xl:text-[1.2rem]'
                }`}
              >
                Academy
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav
            aria-label="Main"
            className="pointer-events-auto hidden lg:flex items-center self-center gap-7 xl:gap-9 lg:mr-[2vw] xl:mr-[4vw]"
          >
            <ul className="flex items-center gap-7 xl:gap-9">
              {INLINE_LINKS.map(({ label, href }) => {
                const isActive = active === href;
                return (
                  <li key={label}>
                    <a
                      href={href}
                      onClick={(e) => handleLinkClick(e, href)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative inline-block py-1.5 text-base xl:text-[17px] font-medium transition-colors duration-200 ${
                        isActive ? 'text-navy' : 'text-slate hover:text-navy'
                      }`}
                    >
                      {label}
                      {/* red-pen squiggle, drawn in when the link becomes active */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 100 10"
                        preserveAspectRatio="none"
                        fill="none"
                        className="pointer-events-none absolute -bottom-0.5 -left-1.5 h-2.5 w-[calc(100%+0.75rem)] overflow-visible"
                      >
                        <path
                          d="M2 6 C 18 1, 30 9, 48 4 S 80 8, 98 3"
                          className="stroke-pen transition-[stroke-dashoffset] duration-500 ease-out"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          pathLength={1}
                          strokeDasharray="1 2"
                          strokeDashoffset={isActive ? 0 : 1.03}
                        />
                      </svg>
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href={CONTACT_HREF}
              onClick={(e) => handleLinkClick(e, CONTACT_HREF)}
              aria-current={active === CONTACT_HREF ? 'true' : undefined}
              className={`stamp group inline-flex items-center gap-1.5 bg-paper px-5 xl:px-6 text-base xl:text-[17px] font-semibold text-navy [--stamp-shadow:var(--color-blush-deep)] ${
                scrolled ? 'h-10 xl:h-11' : 'h-11 xl:h-12'
              } ${active === CONTACT_HREF ? 'bg-highlight' : ''}`}
            >
              Contact us
              <ArrowUpRight
                size={18}
                strokeWidth={2.25}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </nav>

          {/* Phones and tablets: hamburger on the right */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="stamp pointer-events-auto lg:hidden self-center flex h-11 w-11 shrink-0 items-center justify-center bg-paper text-navy [--stamp-shadow:var(--color-blush-deep)] cursor-pointer"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu panel */}
        <ul
          id="mobile-menu"
          aria-hidden={!open}
          className={`pointer-events-auto lg:hidden absolute inset-x-6 sm:inset-x-12 top-full mt-2 rounded-sm border-2 border-navy bg-paper p-2 shadow-[5px_5px_0_var(--color-blush-deep)] transition-[opacity,transform,visibility] duration-200 ${
            open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
          }`}
        >
          {NAV_LINKS.map(({ label, href, icon: Icon }) => {
            const isActive = active === href;
            return (
              <li key={label}>
                <a
                  href={href}
                  onClick={(e) => handleLinkClick(e, href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`flex h-14 items-center gap-4 rounded-sm px-4 text-[1.0625rem] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-highlight/60 text-navy'
                      : 'text-slate hover:bg-navy/5 hover:text-navy active:bg-navy/5'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-sm border ${
                      isActive
                        ? 'border-navy bg-paper-card text-navy'
                        : 'border-navy/20 text-navy/70'
                    }`}
                  >
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <span>{label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </header>

      {open && (
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-20 lg:hidden cursor-default bg-navy/20"
        />
      )}
    </>
  );
}