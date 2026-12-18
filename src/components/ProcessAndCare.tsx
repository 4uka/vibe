import { useState } from 'react';
import { PREP_TIPS, PROCESS_STEPS } from '../data/studio';

export function ProcessAndCare() {
  const [careTab, setCareTab] = useState<'before' | 'after'>('before');

  const tips = careTab === 'before' ? PREP_TIPS.before : PREP_TIPS.after;

  return (
    <section id="process" className="section section-cream-alt">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Как проходит визит</span>
          <h2 className="section-title">Спокойно на каждом этапе</h2>
          <p className="section-subtitle">
            От первой консультации до ухода после процедуры — всё продумано так, чтобы вам было комфортно и понятно.
          </p>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((step) => (
            <article key={step.num} className="process-card">
              <div className="process-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>

        <div className="care-box">
          <div className="care-header">
            <div>
              <h3 style={{ margin: 0, fontSize: 22, fontWeight: 600, color: 'var(--charcoal-deep)' }}>
                Памятка гостя студии
              </h3>
              <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--text-muted)' }}>
                Простые правила, которые усиливают эффект и берегут кожу
              </p>
            </div>

            <div className="pricing-tabs" role="tablist" aria-label="Памятка по уходу">
              <button
                type="button"
                role="tab"
                aria-selected={careTab === 'before'}
                className={`pricing-tab ${careTab === 'before' ? 'active' : ''}`}
                onClick={() => setCareTab('before')}
              >
                Подготовка за 24 ч
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={careTab === 'after'}
                className={`pricing-tab ${careTab === 'after' ? 'active' : ''}`}
                onClick={() => setCareTab('after')}
              >
                Уход после сеанса
              </button>
            </div>
          </div>

          <ul className="care-list">
            {tips.map((tip) => (
              <li key={tip}>
                <span className="care-dot" aria-hidden="true" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
