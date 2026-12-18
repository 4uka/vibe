import { Feather, Heart, Sparkles, Zap } from 'lucide-react';
import { BRAND_ELEMENTS } from '../data/studio';

function ElementIcon({ symbol }: { symbol: 'flower' | 'butterfly' | 'heart' | 'laser' }) {
  if (symbol === 'flower') {
    return <img src="./brand/flower-dark.svg" alt="" style={{ width: 22, height: 22, objectFit: 'contain' }} />;
  }
  if (symbol === 'butterfly') return <Feather size={20} />;
  if (symbol === 'heart') return <Heart size={20} />;
  return <Zap size={20} />;
}

export function AboutBrand() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="about-photo-wrap">
          <img
            src="./images/studio-interior.webp"
            alt="Интерьер студии лазерной эпиляции Вайб в Саратове"
            width={1152}
            height={864}
            loading="lazy"
            decoding="async"
          />
          <div className="about-logo-stamp">
            <img src="./brand/logo-horiz-pink.svg" alt="вайб" />
          </div>
        </div>

        <div>
          <div className="section-header" style={{ marginBottom: 16 }}>
            <span className="eyebrow">
              <Sparkles size={14} />
              <span>О студии и философии</span>
            </span>
            <h2 className="section-title">Больше, чем просто процедура</h2>
            <p className="section-subtitle">
              Мы создали «Вайб» в Саратове как место, где о вашей коже заботятся спокойно,
              стерильно и без неловкости. Каждая деталь логотипа и интерьера отражает наш подход к комфорту.
            </p>
          </div>

          <div className="brand-elements-grid">
            {BRAND_ELEMENTS.map((item) => (
              <div key={item.id} className="brand-element-card">
                <div className="element-icon-box">
                  <ElementIcon symbol={item.symbol} />
                </div>
                <h3 className="element-title">{item.title}</h3>
                <p className="element-meaning">{item.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
