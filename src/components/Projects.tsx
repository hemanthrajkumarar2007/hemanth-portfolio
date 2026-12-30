import { useMemo, useState } from 'react';
import { ArrowUpRight, Expand, Github, ImageOff } from 'lucide-react';
import {
  FILTER_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ProjectModal } from './ProjectModal';

export function Projects() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>(0.08);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.filterCategory === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="section section--alt">
      <div ref={ref} className={`container reveal ${visible ? 'is-visible' : ''}`}>
        <div className="section-header-row">
          <div>
            <p className="eyebrow">// SELECTED WORK</p>
            <h2 className="section-title">Selected Projects</h2>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
            {FILTER_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-stack">
          {filteredProjects.map((project) => {
            const cover = project.screenshots[0];

            return (
              <article key={project.id} className="project-card">
                <div className="project-media">
                  <div className="browser-chrome">
                    <div className="browser-dots" aria-hidden="true">
                      <span className="browser-dot browser-dot--r" />
                      <span className="browser-dot" />
                      <span className="browser-dot" />
                    </div>
                    <span className="browser-path">{project.repoName}</span>
                  </div>

                  {cover ? (
                    <button
                      type="button"
                      className="project-frame"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Open case study and screenshots for ${project.shortTitle}`}
                    >
                      <img src={cover.src} alt={cover.caption} loading="lazy" decoding="async" />
                      <div className="project-frame__overlay">
                        <span className="project-frame__badge">
                          <Expand size={12} aria-hidden="true" />
                          {project.screenshots.length > 1
                            ? `View ${project.screenshots.length} screenshots`
                            : 'Inspect screenshot'}
                        </span>
                      </div>
                    </button>
                  ) : (
                    <div className="project-placeholder">
                      <div className="project-placeholder__icon" aria-hidden="true">
                        <ImageOff size={22} />
                      </div>
                      <p className="project-placeholder__title">Application Screenshot Pending</p>
                      <p className="project-placeholder__note">
                        {project.missingScreenshotNote ??
                          `Capture screenshots from ${project.shortTitle} to showcase here.`}
                      </p>
                    </div>
                  )}
                </div>

                <div className="project-info">
                  <div className="project-meta">
                    <span className="project-cat">{project.categoryLabel}</span>
                    <span className="project-year">{project.year}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.summary}</p>

                  <div className="tag-row">
                    {project.tech.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setSelectedProject(project)}
                    >
                      View Case Study
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Github size={15} aria-hidden="true" />
                      GitHub Repo
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
