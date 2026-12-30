import { Compass, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function About() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" className="section section--alt">
      <div ref={ref} className={`container about-grid reveal ${visible ? 'is-visible' : ''}`}>
        <div>
          <p className="eyebrow">// ABOUT ME</p>
          <h2 className="section-title">
            Building at the intersection of AI and software engineering.
          </h2>
        </div>

        <div className="about-body">
          <p className="section-subtitle">
            I&apos;m {PROFILE.name}, pursuing a {PROFILE.education.degree} at{' '}
            {PROFILE.education.institution}. I enjoy turning real operational and everyday
            problems into dependable software — whether that means thread-safe Java backends,
            LLM-powered automation workflows, or clean full-stack web apps.
          </p>

          <div className="about-cards">
            <article className="info-card">
              <div className="card-icon" aria-hidden="true">
                <GraduationCap size={18} />
              </div>
              <h3>Academic Focus</h3>
              <p>
                B.Tech in AI &amp; ML at NMIT, Bengaluru — strengthening foundations in machine
                learning, algorithms, databases, and software systems.
              </p>
            </article>

            <article className="info-card">
              <div className="card-icon" aria-hidden="true">
                <Compass size={18} />
              </div>
              <h3>Engineering Mindset</h3>
              <p>
                Focused on practical execution: clean APIs, verified tests, thoughtful architecture,
                and interfaces that stay fast and approachable.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
