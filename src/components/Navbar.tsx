import { useEffect, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);

      const scrollPos = window.scrollY + 180;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#top" className="brand" aria-label="Hemanth Rajkumar A R home">
            <span className="brand__mark" aria-hidden="true">
              H
            </span>
            <span>
              {PROFILE.shortName}
              <span className="brand__suffix">{PROFILE.brandSuffix}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeId === item.id ? 'nav-link--active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="Open GitHub profile"
              title="GitHub"
            >
              <Github size={17} />
            </a>
            <a href="#contact" className="btn btn-primary btn-sm nav-cta">
              Get in Touch
            </a>
            <button
              type="button"
              className="icon-btn menu-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <nav
        id="mobile-nav"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`mobile-drawer__link ${activeId === item.id ? 'mobile-drawer__link--active' : ''}`}
            onClick={handleLinkClick}
            tabIndex={menuOpen ? 0 : -1}
          >
            {item.label}
          </a>
        ))}
        <div className="mobile-drawer__footer">
          <a
            href="#contact"
            className="btn btn-primary"
            style={{ flex: 1 }}
            onClick={handleLinkClick}
            tabIndex={menuOpen ? 0 : -1}
          >
            Get in Touch
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label="GitHub profile"
            tabIndex={menuOpen ? 0 : -1}
          >
            <Github size={18} />
          </a>
        </div>
      </nav>
    </>
  );
}
