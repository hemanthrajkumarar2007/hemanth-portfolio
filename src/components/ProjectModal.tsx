import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Github, ImageOff, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
  }, [project.id]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (project.screenshots.length > 1) {
        if (e.key === 'ArrowRight') {
          setSlideIndex((i) => (i + 1) % project.screenshots.length);
        } else if (e.key === 'ArrowLeft') {
          setSlideIndex((i) => (i - 1 + project.screenshots.length) % project.screenshots.length);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, project.screenshots.length]);

  const currentShot = project.screenshots[slideIndex];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="project-cat">{project.categoryLabel}</span>
            <h3 id="modal-project-title">{project.title}</h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close case study dialog"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {currentShot ? (
            <div className="modal-gallery">
              <div className="modal-gallery__stage">
                <img src={currentShot.src} alt={currentShot.caption} />
                {project.screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="modal-gallery__nav modal-gallery__nav--prev"
                      aria-label="Previous screenshot"
                      onClick={() =>
                        setSlideIndex(
                          (i) => (i - 1 + project.screenshots.length) % project.screenshots.length
                        )
                      }
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      className="modal-gallery__nav modal-gallery__nav--next"
                      aria-label="Next screenshot"
                      onClick={() => setSlideIndex((i) => (i + 1) % project.screenshots.length)}
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>
              <div className="modal-gallery__caption">
                <span>{currentShot.caption}</span>
                {project.screenshots.length > 1 && (
                  <span style={{ fontFamily: 'var(--font-mono)', flexShrink: 0 }}>
                    {slideIndex + 1} / {project.screenshots.length}
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="project-placeholder" style={{ borderRadius: '12px' }}>
              <div className="project-placeholder__icon" aria-hidden="true">
                <ImageOff size={22} />
              </div>
              <p className="project-placeholder__title">Application Screenshot Pending</p>
              <p className="project-placeholder__note">{project.missingScreenshotNote}</p>
            </div>
          )}

          <div>
            <p className="modal-section-title">Overview</p>
            <p className="section-subtitle">{project.overview}</p>
          </div>

          <div>
            <p className="modal-section-title">Verified Engineering Highlights</p>
            <ul className="modal-list">
              {project.highlights.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="modal-section-title">Technology Stack</p>
            <div className="tag-row">
              {project.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-footer">
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
              }}
            >
              Source: {project.repoName}
            </span>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm"
            >
              <Github size={15} aria-hidden="true" />
              Open on GitHub
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
