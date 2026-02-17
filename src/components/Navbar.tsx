import { useEffect, useState } from 'react';

const navLinks = [
  { label: 'Notre Vision', href: '#vision' },
  { label: 'Le Projet', href: '#projet' },
  { label: 'Comment Donner', href: '#don' },
  { label: 'Nos Pasteurs', href: '#pasteurs' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onDonClick: () => void;
}

export default function Navbar({ onDonClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 px-6 lg:px-20 py-4 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-primary/10 shadow-sm'
          : 'bg-white/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="text-primary">
            <span className="material-symbols-outlined icon-filled text-4xl">church</span>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-primary leading-none uppercase">
              CIIE
            </h1>
            <p className="text-[10px] tracking-[0.2em] uppercase font-sans font-bold text-accent-gold">
              Gethsémané
            </p>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 font-sans text-sm font-semibold tracking-wide">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-slate-700 hover:text-primary transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-accent-gold after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <button
          onClick={onDonClick}
          className="hidden md:block bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg font-sans font-bold text-sm transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5"
        >
          Faire un Don
        </button>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-primary"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Ouvrir le menu"
        >
          <span className="material-symbols-outlined text-3xl">
            {menuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-primary/10 px-6 py-6 space-y-4 font-sans font-semibold text-sm">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-slate-700 hover:text-primary transition-colors py-1"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => { setMenuOpen(false); onDonClick(); }}
            className="mt-4 w-full bg-primary text-white py-3 rounded-lg font-bold"
          >
            Faire un Don
          </button>
        </div>
      )}
    </header>
  );
}
