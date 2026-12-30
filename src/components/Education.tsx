import { PROFILE } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Education() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="education" className="section">
      <div ref={ref} className={`container education-grid reveal ${visible ? 'is-visible' : ''}`}>
        <div>
          <p className="eyebrow">// EDUCATION</p>
          <h2 className="section-title">Academic Foundation</h2>
          <p className="section-subtitle" style={{ marginTop: '14px', maxWidth: '380px' }}>
            Undergraduate training centered on artificial intelligence, machine learning, and core
            computer science engineering.
          </p>
        </div>

        <article className="edu-card">
          <div className="edu-card__top">
            <h3>{PROFILE.education.degree}</h3>
            <span className="edu-badge">{PROFILE.education.shortInstitution}</span>
          </div>
          <p className="edu-institution">{PROFILE.education.institution}</p>
          <p className="edu-summary">{PROFILE.education.summary}</p>
        </article>
      </div>
    </section>
  );
}
