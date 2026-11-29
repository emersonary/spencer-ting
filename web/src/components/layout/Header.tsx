import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AppLink, AppNavLink } from '../routing/AppLink';
import { useTranslation } from 'react-i18next';
import { HeaderAccountMenu } from '../../accounts';
import { BrandWordmark } from '../BrandWordmark';
import { FairHousingBanner } from '../FairHousingBanner';
import './Header.css';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { t } = useTranslation();
  const location = useLocation();
  const insightsActive = location.pathname.startsWith('/blog');

  const leadingNav = [
    { to: '/about', label: t('nav.about') },
    { to: '/properties', label: t('nav.properties') },
    { to: '/buy', label: t('nav.buy') },
    { to: '/sell', label: t('nav.sell') },
  ];
  const trailingNav = [
    { to: '/mortgage-calculator', label: t('nav.mortgage') },
    { to: '/contact', label: t('nav.contact') },
  ];

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="container header-top-inner">
          <FairHousingBanner />
          <div className="header-top-actions">
            <AppLink to="/contact" className="header-cta">
              {t('hero.ctaTalk')}
            </AppLink>
            <HeaderAccountMenu />
          </div>
        </div>
      </div>

      <div className="container header-main">
        <AppLink to="/" className="logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-mark" aria-hidden="true">
            <span className="logo-mark-s">S</span>
            <span className="logo-mark-t">T</span>
          </span>
          <span>
            <strong>
              <BrandWordmark />
            </strong>
            <small>{t('brand.tagline')}</small>
          </span>
        </AppLink>

        <button
          type="button"
          className="menu-toggle"
          aria-label={t('common.toggleMenu')}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`main-nav ${menuOpen ? 'open' : ''}`}>
          <ul>
            {leadingNav.map((item) => (
              <li key={item.to}>
                <AppNavLink
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => (isActive ? 'active' : undefined)}
                >
                  {item.label}
                </AppNavLink>
              </li>
            ))}
            <li
              className="has-dropdown"
              onMouseEnter={() => setOpenDropdown('insights')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                className={`nav-parent${insightsActive ? ' active' : ''}`}
                aria-expanded={openDropdown === 'insights'}
                onClick={() => setOpenDropdown((d) => (d === 'insights' ? null : 'insights'))}
              >
                {t('nav.blog')}
              </button>
              <ul className={`dropdown ${openDropdown === 'insights' ? 'show' : ''}`}>
                <li>
                  <AppNavLink to="/blog" end onClick={() => setMenuOpen(false)}>
                    {t('nav.blogAll')}
                  </AppNavLink>
                </li>
                <li>
                  <AppNavLink to="/blog/market-reports" onClick={() => setMenuOpen(false)}>
                    {t('nav.marketReports')}
                  </AppNavLink>
                </li>
                <li>
                  <AppNavLink to="/blog/neighborhoods" onClick={() => setMenuOpen(false)}>
                    {t('nav.neighborhoods')}
                  </AppNavLink>
                </li>
              </ul>
            </li>
            {trailingNav.map((item) => (
              <li key={item.to}>
                <AppNavLink
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => (isActive ? 'active' : undefined)}
                >
                  {item.label}
                </AppNavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
