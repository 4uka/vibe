import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ExternalLink, Loader2, X } from 'lucide-react';
import { getDikidiProfileUrl, getDikidiRecordUrl } from '../data/studio';

interface DikidiWidgetModalProps {
  isOpen: boolean;
  serviceId?: number;
  serviceLabel?: string;
  onClose: () => void;
}

export function DikidiWidgetModal({
  isOpen,
  serviceId,
  serviceLabel,
  onClose,
}: DikidiWidgetModalProps) {
  const [loaded, setLoaded] = useState(false);

  const modalId = useMemo(
    () => `vibe-${Math.random().toString(36).slice(2, 10)}`,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isOpen, serviceId],
  );

  useEffect(() => {
    if (!isOpen) return;
    setLoaded(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const handleMessage = (e: MessageEvent) => {
      if (typeof e.data !== 'string') return;
      try {
        const payload = JSON.parse(e.data) as { modalId?: string; action?: string };
        if (payload.modalId === modalId) {
          if (payload.action === 'ready') {
            setLoaded(true);
          } else if (payload.action === 'close' || payload.action === 'remove') {
            onClose();
          }
        }
      } catch {
        // Ignore unrelated postMessage payloads
      }
    };

    window.addEventListener('keydown', handleKey);
    window.addEventListener('message', handleMessage);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('message', handleMessage);
    };
  }, [isOpen, modalId, onClose]);

  if (!isOpen) return null;

  const baseUrl = getDikidiRecordUrl(serviceId);
  const sep = baseUrl.includes('?') ? '&' : '?';
  const iframeUrl = `${baseUrl}${sep}source=widget&mode=website&modalId=${modalId}`;
  const externalUrl = getDikidiProfileUrl(serviceId);

  return (
    <div
      className="dikidi-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Онлайн-запись в студию Вайб"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="dikidi-modal-shell">
        <div className="dikidi-modal-bar">
          <button
            type="button"
            className="dikidi-modal-back"
            onClick={onClose}
            aria-label="Вернуться на сайт"
          >
            <ArrowLeft size={16} />
            <span>На сайт</span>
          </button>

          <div className="dikidi-modal-title">
            <img src="./brand/flower-pink.svg" alt="" />
            <span>{serviceLabel ? serviceLabel : 'Онлайн-запись · Вайб'}</span>
          </div>

          <div className="dikidi-modal-actions">
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="dikidi-modal-ext"
              title="Открыть в DIKIDI"
              aria-label="Открыть в DIKIDI в отдельной вкладке"
            >
              <ExternalLink size={16} />
            </a>
            <button
              type="button"
              className="dikidi-modal-close"
              onClick={onClose}
              aria-label="Закрыть окно записи"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="dikidi-modal-frame-wrap">
          {!loaded && (
            <div className="dikidi-modal-loader" aria-live="polite">
              <Loader2 size={28} className="dikidi-spin" />
              <span>Загружаем расписание «Вайб»…</span>
            </div>
          )}
          <iframe
            key={iframeUrl}
            src={iframeUrl}
            title="Виджет онлайн-записи DIKIDI — Вайб"
            className={`dikidi-modal-iframe ${loaded ? 'is-loaded' : ''}`}
            allow="payment; clipboard-write; geolocation"
            onLoad={() => setLoaded(true)}
          />
        </div>
      </div>
    </div>
  );
}
