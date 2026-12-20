'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Moon } from '@phosphor-icons/react/dist/ssr';

const links = [
  { href: '/#about', label: 'About' },
  { href: '/#expertise', label: 'Expertise' },
  { href: '/#services', label: 'Services' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/consultants', label: 'Join as Consultant' },
  { href: '/#contact', label: 'Book Consultation', cta: true },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (!menuOpen) return;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
  };

  return (
    <header className="site-header">
      <a href="#main" className="skip-link">Skip to content</a>
      <nav className={`navbar${menuOpen ? ' menu-open' : ''}`}>
        <Link href="/" className="nav-logo" onClick={() => setMenuOpen(false)}>
          <span>
            <span className="logo-brand">Thinkerva</span>
            <span className="logo-tld">.com</span>
          </span>
          <span className="logo-tagline">Thinking in Variation</span>
        </Link>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
          {links.map((l, i) => (
            <li key={l.href} style={{ '--i': i }}>
              <Link
                href={l.href}
                className={`nav-link${l.cta ? ' nav-link--cta' : ''}`}
                aria-current={pathname === l.href ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            <Sun size={20} className="icon-sun" />
            <Moon size={20} className="icon-moon" />
          </button>
          <button
            className={`hamburger${menuOpen ? ' active' : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
    </header>
  );
}
