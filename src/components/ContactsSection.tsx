import { useState } from 'react';
import { CalendarCheck, Check, Clock, Copy, MapPin, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/studio';

interface ContactsSectionProps {
  onOpenBooking: (serviceLabel?: string) => void;
}

export function ContactsSection({ onOpenBooking }: ContactsSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contacts" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Контакты в Саратове</span>
          <h2 className="section-title">Ждём вас в «Вайб»</h2>
          <p className="section-subtitle">
            Удобное расположение в Заводском районе и быстрая онлайн-запись на любое свободное время.
          </p>
        </div>

        <div className="contacts-grid">
          <div className="contacts-card">
            <div className="contact-rows">
              <div className="contact-row">
                <div className="contact-icon">
                  <MapPin size={19} />
                </div>
                <div>
                  <div className="contact-label">Адрес студии</div>
                  <div className="contact-value">{STUDIO_INFO.addressFull}</div>
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-icon">
                  <Clock size={19} />
                </div>
                <div>
                  <div className="contact-label">Режим работы</div>
                  <div className="contact-value">{STUDIO_INFO.hours}</div>
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-icon">
                  <Phone size={19} />
                </div>
                <div>
                  <div className="contact-label">Телефон и запись</div>
                  <div className="contact-value" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
                    <a href={STUDIO_INFO.phoneHref} style={{ textDecoration: 'underline' }}>
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      className="copy-pill"
                      onClick={handleCopyPhone}
                      aria-label="Скопировать номер телефона"
                    >
                      {copied ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copied ? 'Скопировано' : 'Копировать'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <button
                type="button"
                className="btn btn-blush"
                style={{ width: '100%' }}
                onClick={() => onOpenBooking()}
              >
                <CalendarCheck size={18} />
                <span>Записаться онлайн в DIKIDI</span>
              </button>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a
                  href={STUDIO_INFO.yandexMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-vk-arrow"
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  <span className="vk-arrow-line" aria-hidden="true" />
                  <span>Яндекс Карты</span>
                </a>
                <a
                  href={STUDIO_INFO.twoGisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-vk-arrow"
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  <span className="vk-arrow-line" aria-hidden="true" />
                  <span>2ГИС</span>
                </a>
              </div>
            </div>
          </div>

          <div className="map-frame-wrap">
            <iframe
              title="Студия лазерной эпиляции Вайб на карте Саратова"
              src={STUDIO_INFO.yandexMapEmbedUrl}
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
