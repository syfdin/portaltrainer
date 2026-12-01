import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { siteConfig } from '../data/links';

export default function Header({ currentPage = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = currentPage === 'home';
  const isTrainerTools = currentPage === 'trainer-tools';
  const isLdTools = currentPage === 'ld-tools';

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPage]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a
          className="brand"
          href="#/"
          aria-label={`${siteConfig.portalName} ${siteConfig.division} — kembali ke beranda`}
          onClick={closeMenu}
        >
          <BrandLogo />
          <span className="brand__text">
            <span className="brand__name">{siteConfig.portalName}</span>
            <span className="brand__division">{siteConfig.division}</span>
          </span>
        </a>

        <button
          type="button"
          className="header-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="header-nav"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X size={22} strokeWidth={2.2} aria-hidden="true" />
          ) : (
            <Menu size={22} strokeWidth={2.2} aria-hidden="true" />
          )}
        </button>

        <nav
          id="header-nav"
          className={`header-nav${menuOpen ? ' header-nav--open' : ''}`}
          aria-label="Navigasi utama"
        >
          <a
            className={`header-nav__link${isHome ? ' header-nav__link--active' : ''}`}
            href="#/"
            aria-current={isHome ? 'page' : undefined}
            onClick={closeMenu}
          >
            Home
          </a>
          <a
            className={`header-nav__link${isTrainerTools ? ' header-nav__link--active' : ''}`}
            href="#/trainer-tools"
            aria-current={isTrainerTools ? 'page' : undefined}
            onClick={closeMenu}
          >
            Trainer Tools
          </a>
          <a
            className={`header-nav__link${isLdTools ? ' header-nav__link--active' : ''}`}
            href="#/ld-tools"
            aria-current={isLdTools ? 'page' : undefined}
            onClick={closeMenu}
          >
            L&amp;D Tools
          </a>
        </nav>
      </div>
    </header>
  );
}
