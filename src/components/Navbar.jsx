import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Subjects', href: '#subjects' },
    { label: 'Approach', href: '#approach' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="absolute top-0 left-0 right-0 z-20 bg-transparent">
      <nav className="w-full px-6 sm:px-12 lg:px-20 py-6 flex items-center justify-between">
        <a
          href="#"
          className="font-[family-name:var(--font-display)] text-xl font-bold tracking-wide text-[#1E2B45]"
        >
          Rashmi&apos;s Academy
        </a>

        <ul className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#334155]">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="hover:text-[#C85A32] transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden text-[#1E2B45] p-1"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <ul className="md:hidden px-6 pb-4 flex flex-col gap-3 text-[15px] font-medium text-[#334155]">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-1 hover:text-[#C85A32]"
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