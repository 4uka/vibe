import { useState } from 'react';
import { Plus, Star } from 'lucide-react';
import { FAQ_ITEMS, REVIEWS, STUDIO_INFO } from '../data/studio';

export function ReviewsAndFaq() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <>
      <section id="reviews" className="section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="eyebrow">Отзывы гостей</span>
              <h2 className="section-title">Впечатления о студии</h2>
              <p className="section-subtitle">
                Теплые слова гостей из Саратова о комфорте процедур, чистоте и заботе мастеров.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a
                href={STUDIO_INFO.twoGisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-vk-arrow btn-vk-arrow-dark"
              >
                <span className="vk-arrow-line" aria-hidden="true" />
                <span>2ГИС</span>
              </a>
              <a
                href={STUDIO_INFO.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-vk-arrow btn-vk-arrow-dark"
              >
                <span className="vk-arrow-line" aria-hidden="true" />
                <span>Яндекс Карты</span>
              </a>
            </div>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((rev) => (
              <article key={rev.id} className="review-card">
                <div className="review-stars" aria-label={`Оценка ${rev.rating} из 5`}>
                  {Array.from({ length: rev.rating }, (_, idx) => (
                    <Star key={idx} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="review-text">«{rev.text}»</p>
                <div className="review-meta">
                  <div>
                    <strong style={{ color: 'var(--charcoal-deep)' }}>{rev.author}</strong>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{rev.service}</div>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{rev.source}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section section-cream-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Частые вопросы</span>
            <h2 className="section-title">Ответы перед визитом</h2>
            <p className="section-subtitle">
              Собрали главные вопросы о лазерной эпиляции, подготовке и записи в студию «Вайб».
            </p>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </button>
                  {isOpen && <div className="faq-panel">{item.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
