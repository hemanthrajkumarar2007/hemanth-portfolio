import { useRef } from 'react';
import { ArrowDownRight, ChevronDown, Mail } from 'lucide-react';
import characterImg from '../assets/hemanth-character.png';
import { PROFILE } from '../data/portfolio';
import { useParallax } from '../hooks/useParallax';

const EMBERS = [
  { left: '58%', bottom: '18%', size: 4, duration: '7.5s', delay: '0s' },
  { left: '66%', bottom: '12%', size: 3, duration: '9s', delay: '1.6s' },
  { left: '74%', bottom: '20%', size: 5, duration: '8.2s', delay: '3.1s' },
  { left: '82%', bottom: '16%', size: 3, duration: '10s', delay: '0.8s' },
  { left: '62%', bottom: '26%', size: 3, duration: '6.8s', delay: '2.4s' },
  { left: '79%', bottom: '28%', size: 4, duration: '8.6s', delay: '4.2s' },
  { left: '70%', bottom: '10%', size: 3, duration: '7.2s', delay: '5.1s' },
];

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const parallax = useParallax(heroRef, 14);

  return (
    <section id="top" ref={heroRef} className="hero" aria-label="Introduction">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__embers" aria-hidden="true">
        {EMBERS.map((ember, idx) => (
          <span
            key={idx}
            className="ember"
            style={{
              left: ember.left,
              bottom: ember.bottom,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              animationDuration: ember.duration,
              animationDelay: ember.delay,
            }}
          />
        ))}
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow">
            <span>PORTFOLIO</span>
            <span aria-hidden="true">/</span>
            <span>{PROFILE.location.toUpperCase()}</span>
          </p>

          <h1 className="hero__title">
            Hemanth
            <br />
            Rajkumar A R
          </h1>

          <p className="hero__role">{PROFILE.role}</p>

          <p className="hero__bio">{PROFILE.tagline}</p>

          <div className="hero__ctas">
            <a href="#projects" className="btn btn-primary">
              <ArrowDownRight size={17} aria-hidden="true" />
              View Projects
            </a>
            <a href={PROFILE.mailtoHref} className="btn btn-secondary">
              <Mail size={16} aria-hidden="true" />
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div
            className="hero__glow"
            aria-hidden="true"
            style={{
              transform: `translate3d(${parallax.x * -0.45}px, ${parallax.y * -0.45}px, 0)`,
            }}
          />
          <div
            className="hero__ring"
            aria-hidden="true"
            style={{
              transform: `translate3d(${parallax.x * -0.25}px, ${parallax.y * -0.25}px, 0)`,
            }}
          />
          <div
            className="hero__character-parallax"
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y * 0.75}px, 0) rotate(${parallax.x * 0.08}deg)`,
            }}
          >
            <div className="hero__character-float">
              <img
                src={characterImg}
                alt="Illustrated portrait of Hemanth Rajkumar A R wearing glasses and a black-and-orange hoodie"
                className="hero__character"
                width={510}
                height={530}
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll-hint" aria-label="Scroll to About section">
        <span>Scroll</span>
        <ChevronDown size={15} aria-hidden="true" />
      </a>
    </section>
  );
}
