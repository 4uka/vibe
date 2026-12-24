import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studio';

interface HeaderProps {
  onOpenDikidi: () => void;
}

const NAV_LINKS = [
  { href: '#services', label: 'Услуги' },
  { href: '#about', label: 'О нас' },
  { href: '#pricing', label: 'Цены' },
  { href: '#membership', label: 'Абонементы' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#contacts', label: 'Контакты' },
];

export function Header({ onOpenDikidi }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-lockup" aria-label="Вайб — студия лазерной эпиляции">
          <img src="./brand/flower-pink.svg" alt="" className="brand-flower flower-bloom" />
          <img src="./brand/logo-dark.svg" alt="вайб" className="brand-wordmark" />
        </a>

        <nav className="header-nav" aria-label="Основная навигация">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href={STUDIO_INFO.phoneHref} className="header-phone">
            <Phone size={15} />
            <span>{STUDIO_INFO.phoneDisplay}</span>
          </a>
          <a
            href={STUDIO_INFO.dikidiUrl}
            className="btn btn-primary header-cta"
            onClick={(e) => {
              e.preventDefault();
              onOpenDikidi();
            }}
          >
            Записаться
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a href={STUDIO_INFO.phoneHref} style={{ fontWeight: 600 }}>
          {STUDIO_INFO.phoneDisplay}
        </a>
        <a
          href={STUDIO_INFO.dikidiUrl}
          className="btn btn-primary"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onOpenDikidi();
          }}
        >
          Записаться онлайн
        </a>
      </div>
    </header>
  );
}
