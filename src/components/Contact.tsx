import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Contact() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  useEffect(() => {
    if (!copied && !copyError) return;
    const timer = window.setTimeout(() => {
      setCopied(false);
      setCopyError(false);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [copied, copyError]);

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const temp = document.createElement('textarea');
        temp.value = PROFILE.email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        success = document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        success = false;
      }
    }

    setCopyError(!success);
    setCopied(success);
  };

  return (
    <section id="contact" className="section section--alt">
      <div ref={ref} className={`container contact-grid reveal ${visible ? 'is-visible' : ''}`}>
        <div>
          <p className="eyebrow">// CONTACT</p>
          <h2 className="section-title">Let&apos;s connect and collaborate.</h2>
          <p className="section-subtitle" style={{ marginTop: '14px', maxWidth: '430px' }}>
            Open to discussing software engineering internships, AI/ML collaborations, hackathon
            builds, and interesting engineering projects. Reach out directly by email or connect on
            LinkedIn and GitHub.
          </p>
        </div>

        <div className="contact-hub-card">
          <div className="contact-hub-card__email-block">
            <span className="contact-hub-card__kicker">Direct Email</span>
            <a href={PROFILE.mailtoHref} className="contact-email-link">
              <span className="contact-email-link__icon" aria-hidden="true">
                <Mail size={19} />
              </span>
              <span className="contact-email-link__text">{PROFILE.email}</span>
            </a>

            <div className="contact-hub-card__actions">
              <a href={PROFILE.mailtoHref} className="btn btn-primary">
                <Send size={15} aria-hidden="true" />
                Send Email
              </a>
              <button
                type="button"
                className={`btn btn-secondary ${copied ? 'btn-copied' : ''}`}
                onClick={handleCopyEmail}
              >
                {copied ? (
                  <Check size={15} aria-hidden="true" />
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
                {copied ? 'Email Copied!' : 'Copy Email'}
              </button>
            </div>

            <div className="contact-copy-status" role="status" aria-live="polite">
              {copied && <span>Copied {PROFILE.email} to your clipboard.</span>}
              {copyError && (
                <span>Could not copy automatically — please click the email address above.</span>
              )}
            </div>
          </div>

          <div className="contact-hub-card__divider" aria-hidden="true" />

          <div className="contact-social-grid">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-link-card"
            >
              <div className="contact-link-card__left">
                <span className="contact-link-card__icon" aria-hidden="true">
                  <Linkedin size={18} />
                </span>
                <div>
                  <span className="contact-link-card__label">LinkedIn</span>
                  <span className="contact-link-card__value">{PROFILE.linkedinHandle}</span>
                </div>
              </div>
              <ArrowUpRight size={17} color="var(--text-muted)" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="contact-link-card"
            >
              <div className="contact-link-card__left">
                <span className="contact-link-card__icon" aria-hidden="true">
                  <Github size={18} />
                </span>
                <div>
                  <span className="contact-link-card__label">GitHub</span>
                  <span className="contact-link-card__value">{PROFILE.githubHandle}</span>
                </div>
              </div>
              <ArrowUpRight size={17} color="var(--text-muted)" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
