import { useEffect } from 'react';
import { ArrowUpRight, MessageCircle, Phone, Send, X } from 'lucide-react';
import { getDikidiProfileUrl, getDikidiRecordUrl, STUDIO_INFO } from '../data/studio';

interface BookingModalProps {
  isOpen: boolean;
  initialService: string;
  dikidiServiceId?: number;
  onClose: () => void;
}

export function BookingModal({ isOpen, initialService, dikidiServiceId, onClose }: BookingModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const messageText = initialService
    ? `Здравствуйте! Хочу записаться в студию «Вайб» на: ${initialService}`
    : 'Здравствуйте! Хочу записаться в студию «Вайб» в Саратове.';
  const whatsappUrl = `https://wa.me/${STUDIO_INFO.whatsappPhone}?text=${encodeURIComponent(messageText)}`;

  const dikidiHref = getDikidiProfileUrl(dikidiServiceId);
  const dikidiRecordUrl = getDikidiRecordUrl(dikidiServiceId);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Закрыть окно записи"
        >
          <X size={18} />
        </button>

        <span className="eyebrow">Онлайн-запись в Саратове</span>
        <h2
          id="booking-modal-title"
          style={{
            margin: '12px 0 6px',
            fontFamily: 'var(--font-display)',
            fontSize: 28,
            fontWeight: 600,
            textTransform: 'none',
            letterSpacing: '-0.015em',
            color: 'var(--charcoal-deep)',
          }}
        >
          Запись в «Вайб»
        </h2>
        <p style={{ margin: 0, fontSize: 14.5, color: 'var(--text-muted)' }}>
          Выберите удобное окно в DIKIDI за 30 секунд или напишите нам в мессенджер — поможем с подбором комплекса и ответим на вопросы.
        </p>

        {initialService && (
          <div className="modal-selected-box">
            <strong>Выбранная услуга:</strong> {initialService}
          </div>
        )}

        <a
          href={dikidiHref}
          className="btn btn-primary"
          style={{ width: '100%', marginTop: 16 }}
          onClick={(e) => {
            if (window.dikidi?.openModal) {
              e.preventDefault();
              e.stopPropagation();
              onClose();
              window.setTimeout(() => {
                window.dikidi?.openModal?.(dikidiRecordUrl, {
                  home: '0',
                  start: '3',
                  mode: 'website',
                  backdrop: '1',
                  domain: 'dikidi.ru',
                });
              }, 30);
            }
          }}
        >
          <span>
            {dikidiServiceId
              ? 'Выбрать время для этой услуги в DIKIDI'
              : 'Перейти к выбору времени в DIKIDI'}
          </span>
          <ArrowUpRight size={17} />
        </a>

        <div className="modal-divider">или свяжитесь с нами напрямую</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
          <a
            href={STUDIO_INFO.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-blush"
            style={{ padding: '12px 16px', fontSize: 14 }}
          >
            <Send size={16} />
            <span>Telegram</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            style={{ padding: '12px 16px', fontSize: 14 }}
          >
            <MessageCircle size={16} />
            <span>WhatsApp</span>
          </a>
        </div>

        <a
          href={STUDIO_INFO.phoneHref}
          className="btn btn-outline"
          style={{ width: '100%', marginTop: 10, padding: '12px 16px', fontSize: 14 }}
        >
          <Phone size={16} />
          <span>Позвонить {STUDIO_INFO.phoneDisplay}</span>
        </a>

        <p
          style={{
            margin: '16px 0 0',
            fontSize: 12.5,
            color: 'var(--text-muted)',
            textAlign: 'center',
          }}
        >
          {STUDIO_INFO.addressShort}, 3 этаж · {STUDIO_INFO.hours}
        </p>
      </div>
    </div>
  );
}
