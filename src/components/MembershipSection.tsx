import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { PROMOS, STUDIO_INFO } from '../data/studio';

interface MembershipSectionProps {
  onOpenBooking: (serviceLabel?: string, dikidiServiceId?: number) => void;
}

const COURSE_OPTIONS = [5, 8, 10] as const;

export function MembershipSection({ onOpenBooking }: MembershipSectionProps) {
  const [isFlipped, setIsFlipped] = useState(true);
  const [courseSize, setCourseSize] = useState<5 | 8 | 10>(10);
  const [stampedIndexes, setStampedIndexes] = useState<number[]>([0, 1, 2]);

  const toggleStamp = (idx: number) => {
    if (idx >= courseSize) return;
    setStampedIndexes((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  const handleCourseChange = (size: 5 | 8 | 10) => {
    setCourseSize(size);
    setStampedIndexes((prev) => prev.filter((i) => i < size));
    setIsFlipped(true);
  };

  return (
    <section id="membership" className="section">
      <div className="container">
        <div className="membership-grid">
          <div>
            <div className="card-3d-stage">
              <div
                className={`card-3d-inner ${isFlipped ? 'flipped' : ''}`}
                role="region"
                aria-label="Интерактивный макет фирменного абонемента Вайб"
              >
                <div
                  className="card-face card-face-front"
                  onClick={() => setIsFlipped(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setIsFlipped(true);
                    }
                  }}
                >
                  <img src="./brand/logo-pink.svg" alt="вайб — все будет гладко" />
                  <span className="card-flip-tip">
                    <RotateCw size={13} />
                    <span>Нажмите, чтобы перевернуть</span>
                  </span>
                </div>

                <div className="card-face card-face-back">
                  <div className="card-back-title">
                    Абонемент на <u>&nbsp;{courseSize}&nbsp;</u> процедур
                    <div style={{ fontSize: 13, fontWeight: 500, opacity: 0.85 }}>
                      комплекс <u>&nbsp;S / M / L / XL&nbsp;</u>
                    </div>
                  </div>

                  <div className="card-stamps-grid">
                    {Array.from({ length: 10 }, (_, idx) => {
                      const activeInCourse = idx < courseSize;
                      const isStamped = stampedIndexes.includes(idx) && activeInCourse;
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={!activeInCourse}
                          onClick={() => toggleStamp(idx)}
                          className={`stamp-dot ${isStamped ? 'stamped' : ''}`}
                          style={{
                            opacity: activeInCourse ? 1 : 0.38,
                            cursor: activeInCourse ? 'pointer' : 'default',
                          }}
                          aria-label={`Процедура ${idx + 1}${isStamped ? ' отмечена' : ''}`}
                          title={
                            activeInCourse
                              ? 'Нажмите, чтобы отметить визит'
                              : 'Вне выбранного курса'
                          }
                        >
                          {isStamped && <img src="./brand/flower-pink.svg" alt="" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="card-back-footer">
                    <div>
                      <div>{STUDIO_INFO.phoneDisplay}</div>
                      <div>{STUDIO_INFO.addressShort}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsFlipped(false)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: 11.5,
                        fontWeight: 600,
                        textDecoration: 'underline',
                      }}
                    >
                      <RotateCw size={12} />
                      <span>Лицевая сторона</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-controls">
              {COURSE_OPTIONS.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`chip-btn ${courseSize === size ? 'active' : ''}`}
                  onClick={() => handleCourseChange(size)}
                >
                  Курс {size} процедур
                </button>
              ))}
              <button
                type="button"
                className="chip-btn"
                onClick={() => setIsFlipped((prev) => !prev)}
              >
                <RotateCw size={13} style={{ display: 'inline', marginRight: 5 }} />
                Перевернуть
              </button>
            </div>
          </div>

          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Фирменный абонемент</span>
            <h2 className="section-title">Курс для стойкой гладкости</h2>
            <p className="section-subtitle">
              Чтобы кожа оставалась гладкой надолго, в среднем требуется 6–10 сеансов с интервалом 4–6 недель.
              Фирменный абонемент студии «Вайб» помогает пройти курс системно и с комфортной выгодой.
            </p>
            <p style={{ margin: '4px 0 8px', fontSize: 14.5, color: 'var(--text-muted)' }}>
              Нажимайте на кружки на карте слева — мы перенесли настоящий макет абонемента студии,
              чтобы вы могли наглядно посмотреть, как отмечается прогресс курса.
            </p>
            <div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onOpenBooking(`Абонемент на ${courseSize} процедур`)}
              >
                Узнать условия абонемента
              </button>
            </div>
          </div>
        </div>

        <div className="promos-grid">
          {PROMOS.map((promo) => (
            <article key={promo.id} className="promo-card">
              <img src="./brand/flower-pink.svg" alt="" className="promo-card-flower" />
              <div>
                <span className="promo-tag">{promo.tag}</span>
                <h3 className="promo-title" style={{ marginTop: 12 }}>
                  {promo.title}
                </h3>
                <p className="promo-desc" style={{ marginTop: 8 }}>
                  {promo.description}
                </p>
              </div>
              <div style={{ marginTop: 8 }}>
                <button
                  type="button"
                  className="btn-vk-arrow"
                  onClick={() => onOpenBooking(promo.servicePrefill, promo.dikidiServiceId)}
                >
                  <span className="vk-arrow-line" aria-hidden="true" />
                  <span>{promo.actionLabel}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
