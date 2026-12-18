import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studio';

interface BookingModalProps {
  isOpen: boolean;
  initialService: string;
  onClose: () => void;
}

export function BookingModal({ isOpen, initialService, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState(initialService);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setNote(initialService);
    setSubmitted(false);
  }, [initialService, isOpen]);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
          Выберите удобное время напрямую в DIKIDI или оставьте контакты — мы перезвоним и подберём окно.
        </p>

        {initialService && (
          <div className="modal-selected-box">
            <strong>Выбранная услуга:</strong> {initialService}
          </div>
        )}

        <a
          href={STUDIO_INFO.dikidiUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
          style={{ width: '100%', marginTop: 14 }}
        >
          <span>Перейти к выбору времени в DIKIDI</span>
          <ArrowUpRight size={17} />
        </a>

        <div className="modal-divider">или оставьте заявку на звонок</div>

        {submitted ? (
          <div
            style={{
              backgroundColor: 'var(--blush-soft)',
              borderRadius: 'var(--radius-md)',
              padding: '22px 18px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <CheckCircle2 size={36} color="var(--charcoal-deep)" />
            <strong style={{ fontSize: 17, color: 'var(--charcoal-deep)' }}>
              Заявка принята, {name || 'спасибо'}!
            </strong>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)' }}>
              Администратор студии «Вайб» свяжется с вами по номеру {phone}. Также вы всегда можете записаться напрямую по телефону{' '}
              <a href={STUDIO_INFO.phoneHref} style={{ fontWeight: 600, textDecoration: 'underline' }}>
                {STUDIO_INFO.phoneDisplay}
              </a>
              .
            </p>
            <button type="button" className="btn btn-outline" onClick={onClose} style={{ marginTop: 6 }}>
              Закрыть
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="booking-name">Ваше имя</label>
              <input
                id="booking-name"
                type="text"
                required
                placeholder="Например, Анна"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="booking-phone">Телефон</label>
              <input
                id="booking-phone"
                type="tel"
                required
                placeholder="+7 (927) ___-__-__"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="booking-note">Зона или комплекс</label>
              <textarea
                id="booking-note"
                rows={2}
                placeholder="Комплекс M, подмышки, консультация..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-blush" style={{ width: '100%' }}>
              Жду звонка администратора
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
