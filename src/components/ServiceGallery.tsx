import { VK_SERVICE_CARDS } from '../data/studio';

interface ServiceGalleryProps {
  onOpenBooking: (serviceLabel?: string, dikidiServiceId?: number) => void;
}

export function ServiceGallery({ onOpenBooking }: ServiceGalleryProps) {
  return (
    <section id="services" className="section section-cream-alt">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Услуги студии</span>
            <h2 className="section-title">Популярные направления</h2>
            <p className="section-subtitle">
              Фирменные программы эпиляции для каждой зоны — от аккуратных рук до полного ухода за телом.
            </p>
          </div>
          <a href="#pricing" className="btn-vk-arrow btn-vk-arrow-dark">
            <span className="vk-arrow-line" aria-hidden="true" />
            <span>весь прайс-лист</span>
          </a>
        </div>

        <div className="vk-cards-grid">
          {VK_SERVICE_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              className="vk-service-card"
              onClick={() => onOpenBooking(`${card.title} (${card.priceFrom})`, card.dikidiServiceId)}
            >
              <div className="vk-card-media">
                <img
                  src={card.image}
                  alt={`${card.title} — лазерная эпиляция в студии Вайб`}
                  width={640}
                  height={640}
                  loading="lazy"
                  decoding="async"
                />
                <span className="vk-card-price-pill">{card.priceFrom}</span>
              </div>
              <div className="vk-card-body">
                <h3 className="vk-card-title">{card.title}</h3>
                <p className="vk-card-desc">{card.subtitle}</p>
                <div className="vk-card-footer">
                  <span>{card.duration}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <span className="vk-arrow-line" style={{ width: 24 }} aria-hidden="true" />
                    <span>выбрать</span>
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
