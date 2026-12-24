import { useMemo, useState } from 'react';
import { Check, Clock, Sparkles } from 'lucide-react';
import {
  COMPLEXES,
  SINGLE_ZONES,
  STUDIO_INFO,
  ZONE_CATEGORIES,
  type ComplexOffer,
} from '../data/studio';

interface PricingSectionProps {
  onOpenBooking: (serviceLabel?: string, dikidiServiceId?: number) => void;
  onOpenDikidi: () => void;
}

function formatPrice(val: number): string {
  return `${val.toLocaleString('ru-RU')} ₽`;
}

export function PricingSection({ onOpenBooking, onOpenDikidi }: PricingSectionProps) {
  const [tab, setTab] = useState<'complexes' | 'zones'>('complexes');
  const [selectedIds, setSelectedIds] = useState<string[]>(['underarms', 'bikini-total']);

  const toggleZone = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectedZones = useMemo(
    () => SINGLE_ZONES.filter((z) => selectedIds.includes(z.id)),
    [selectedIds],
  );

  const zonesTotal = useMemo(
    () => selectedZones.reduce((sum, z) => sum + z.price, 0),
    [selectedZones],
  );

  // Detect if user's picked zones match an available Complex at a lower price
  const betterComplex: ComplexOffer | null = useMemo(() => {
    if (selectedIds.length < 2) return null;
    for (const c of COMPLEXES) {
      const allInComplex = c.zoneIds.every((id) => selectedIds.includes(id));
      const sameLength = c.zoneIds.length === selectedIds.length;
      if (allInComplex && sameLength && c.price < zonesTotal) {
        return c;
      }
    }
    return null;
  }, [selectedIds, zonesTotal]);

  const handleBookSelection = () => {
    if (selectedZones.length === 0) {
      onOpenBooking();
      return;
    }
    const label = `${selectedZones.map((z) => z.name).join(' + ')} (${formatPrice(zonesTotal)})`;
    const singleServiceId = selectedZones.length === 1 ? selectedZones[0].dikidiServiceId : undefined;
    onOpenBooking(label, singleServiceId);
  };

  return (
    <section id="pricing" className="section section-cream-alt">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Прозрачный прайс</span>
            <h2 className="section-title">Услуги и стоимость</h2>
            <p className="section-subtitle">
              Выбирайте готовые комплексы с выгодой до 400 ₽ или соберите свой индивидуальный сет в калькуляторе зон.
            </p>
          </div>

          <div className="pricing-tabs" role="tablist" aria-label="Формат прайса">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'complexes'}
              className={`pricing-tab ${tab === 'complexes' ? 'active' : ''}`}
              onClick={() => setTab('complexes')}
            >
              Выгодные комплексы
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'zones'}
              className={`pricing-tab ${tab === 'zones' ? 'active' : ''}`}
              onClick={() => setTab('zones')}
            >
              Отдельные зоны
            </button>
          </div>
        </div>

        {tab === 'complexes' ? (
          <div className="complexes-grid">
            {COMPLEXES.map((c) => {
              const savings = c.regularPrice - c.price;
              return (
                <article
                  key={c.id}
                  className={`complex-card ${c.featured ? 'featured' : ''}`}
                >
                  <div className="complex-top">
                    <span className="complex-code">{c.code}</span>
                    {c.badge ? (
                      <span className="complex-badge">{c.badge}</span>
                    ) : (
                      <span
                        className="complex-badge"
                        style={{
                          backgroundColor: 'var(--blush-soft)',
                          color: 'var(--charcoal-deep)',
                        }}
                      >
                        −{formatPrice(savings)}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="complex-title">{c.title}</h3>
                    <p className="complex-zones">{c.zonesText}</p>
                  </div>

                  <div>
                    <div className="complex-price-row">
                      <span className="complex-price">{formatPrice(c.price)}</span>
                      <span className="complex-old-price">{formatPrice(c.regularPrice)}</span>
                    </div>
                    <div className="complex-meta">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <Clock size={13} />
                        {c.duration}
                      </span>
                      <span>Выгода {formatPrice(savings)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`btn ${c.featured ? 'btn-blush' : 'btn-primary'}`}
                    onClick={() =>
                      onOpenBooking(
                        `${c.title}: ${c.zonesText} — ${formatPrice(c.price)}`,
                        c.dikidiServiceId,
                      )
                    }
                  >
                    Записаться
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="zones-layout">
            <div className="zone-categories">
              {ZONE_CATEGORIES.map((cat) => {
                const items = SINGLE_ZONES.filter((z) => z.category === cat.id);
                return (
                  <div key={cat.id}>
                    <h3 className="zone-cat-title">{cat.label}</h3>
                    <div className="zones-grid">
                      {items.map((zone) => {
                        const isSelected = selectedIds.includes(zone.id);
                        return (
                          <button
                            key={zone.id}
                            type="button"
                            className={`zone-btn ${isSelected ? 'selected' : ''}`}
                            onClick={() => toggleZone(zone.id)}
                          >
                            <span className="zone-btn-left">
                              <span className="zone-check" aria-hidden="true">
                                {isSelected && <Check size={13} strokeWidth={2.8} />}
                              </span>
                              <span className="zone-name">{zone.name}</span>
                            </span>
                            <span className="zone-price">{formatPrice(zone.price)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="calc-summary" aria-label="Итоговый расчёт">
              <h3>Ваш расчёт</h3>
              {selectedZones.length === 0 ? (
                <p style={{ margin: 0, fontSize: 14, color: 'rgba(249,246,241,0.75)' }}>
                  Выберите одну или несколько зон слева, чтобы рассчитать стоимость визита.
                </p>
              ) : (
                <>
                  <ul className="calc-list">
                    {selectedZones.map((z) => (
                      <li key={z.id}>
                        <span>{z.name}</span>
                        <strong>{formatPrice(z.price)}</strong>
                      </li>
                    ))}
                  </ul>

                  {betterComplex && (
                    <div className="calc-smart-hint">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                        <Sparkles size={14} />
                        Выгоднее взять {betterComplex.title}!
                      </span>
                      <span>
                        Эти же зоны в комплексе стоят{' '}
                        <strong>{formatPrice(betterComplex.price)}</strong> вместо{' '}
                        {formatPrice(zonesTotal)} — экономия{' '}
                        {formatPrice(zonesTotal - betterComplex.price)}.
                      </span>
                      <button
                        type="button"
                        className="btn btn-blush"
                        style={{ padding: '9px 14px', fontSize: 13 }}
                        onClick={() =>
                          onOpenBooking(
                            `${betterComplex.title}: ${betterComplex.zonesText} — ${formatPrice(betterComplex.price)}`,
                            betterComplex.dikidiServiceId,
                          )
                        }
                      >
                        Оформить {betterComplex.title} за {formatPrice(betterComplex.price)}
                      </button>
                    </div>
                  )}

                  <div className="calc-total-row">
                    <span style={{ fontSize: 14, color: 'rgba(249,246,241,0.78)' }}>
                      Итого ({selectedZones.length})
                    </span>
                    <span className="calc-total-price">{formatPrice(zonesTotal)}</span>
                  </div>

                  <button
                    type="button"
                    className="btn btn-blush"
                    onClick={handleBookSelection}
                  >
                    Записаться с этим выбором
                  </button>

                  <button
                    type="button"
                    style={{
                      fontSize: 13,
                      color: 'rgba(249,246,241,0.7)',
                      textDecoration: 'underline',
                    }}
                    onClick={() => setSelectedIds([])}
                  >
                    Очистить выбор
                  </button>
                </>
              )}
            </aside>
          </div>
        )}

        <div className="pricing-footnote">
          <span>
            Актуальное расписание свободных окон и полный перечень услуг всегда доступны в онлайн-записи DIKIDI.
          </span>
          <a
            href={STUDIO_INFO.dikidiUrl}
            style={{ fontWeight: 600, textDecoration: 'underline' }}
            onClick={(e) => {
              e.preventDefault();
              onOpenDikidi();
            }}
          >
            Открыть прайс и окна в DIKIDI →
          </a>
        </div>
      </div>
    </section>
  );
}
