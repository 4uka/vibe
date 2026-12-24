import { MapPin, Sparkles, ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studio';

interface HeroProps {
  onOpenDikidi: () => void;
}

export function Hero({ onOpenDikidi }: HeroProps) {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="eyebrow">
            <MapPin size={14} />
            <span>Саратов · {STUDIO_INFO.addressShort}</span>
          </div>

          <h1 className="hero-title">
            Все будет <span className="hero-title-accent">гладко</span>
          </h1>

          <p className="hero-lead">
            Уютная студия лазерной эпиляции «Вайб» в Заводском районе Саратова.
            Деликатный уход, комфортное охлаждение и заметный результат уже после первых визитов.
          </p>

          <div className="hero-cta-row">
            <a
              href={STUDIO_INFO.dikidiUrl}
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                onOpenDikidi();
              }}
            >
              <span>Записаться онлайн</span>
              <ArrowUpRight size={17} />
            </a>
            <a href="#pricing" className="btn btn-outline">
              Рассчитать стоимость
            </a>
          </div>

          <div className="hero-pillars">
            <div className="pillar-item">
              <span className="pillar-title">Без боли и спешки</span>
              <span className="pillar-desc">Мягкое охлаждение и бережный подход</span>
            </div>
            <div className="pillar-item">
              <span className="pillar-title">Выгодные комплексы</span>
              <span className="pillar-desc">Сеты S–XL и фирменные абонементы</span>
            </div>
            <div className="pillar-item">
              <span className="pillar-title">Удобная запись</span>
              <span className="pillar-desc">Онлайн через DIKIDI · {STUDIO_INFO.hours}</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-arch-frame">
            <img
              src="./images/hero-studio.webp"
              alt="Студия лазерной эпиляции Вайб в Саратове — нежность и гладкость кожи"
              width={864}
              height={1152}
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <img
            src="./brand/flower-pink.svg"
            alt=""
            className="hero-floating-flower flower-bloom"
          />

          <div className="hero-floating-badge">
            <div className="hero-badge-icon">
              <Sparkles size={18} />
            </div>
            <div>
              <div className="hero-badge-title">Комплекс M — 1 700 ₽</div>
              <div className="hero-badge-sub">Подмышки + Бикини тотал</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
