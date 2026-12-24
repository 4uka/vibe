import { STUDIO_INFO } from '../data/studio';

interface FooterProps {
  onOpenDikidi: () => void;
}

export function Footer({ onOpenDikidi }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-brand-row">
              <img src="./brand/logo-horiz-pink.svg" alt="вайб" className="footer-logo" />
              <img src="./brand/flower-pink.svg" alt="" className="footer-flower flower-bloom" />
            </div>
            <p style={{ margin: 0, fontSize: 14, color: 'rgba(249, 246, 241, 0.78)' }}>
              {STUDIO_INFO.fullName} · {STUDIO_INFO.slogan}. Деликатный уход за кожей в Саратове.
            </p>
          </div>

          <nav className="footer-links" aria-label="Навигация в подвале">
            <a href="#services">Услуги</a>
            <a href="#about">О нас</a>
            <a href="#pricing">Цены</a>
            <a href="#membership">Абонементы</a>
            <a href="#reviews">Отзывы</a>
            <a href="#faq">Вопросы</a>
            <a href="#contacts">Контакты</a>
            <a
              href={STUDIO_INFO.dikidiUrl}
              onClick={(e) => {
                e.preventDefault();
                onOpenDikidi();
              }}
            >
              Онлайн-запись DIKIDI
            </a>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {STUDIO_INFO.fullName}, {STUDIO_INFO.city}. {STUDIO_INFO.slogan}.
          </span>
          <span>
            {STUDIO_INFO.addressShort} · {STUDIO_INFO.phoneDisplay}
          </span>
        </div>
      </div>
    </footer>
  );
}
