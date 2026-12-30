import { useMemo, useState } from 'react';
import {
  Blocks,
  Bot,
  BrainCircuit,
  Cpu,
  Database,
  GitFork,
  Languages,
  MessageSquareCode,
  Network,
  Orbit,
  ScanEye,
  Share2,
  Sparkles,
  Wand2,
  Webhook,
  Workflow,
} from 'lucide-react';
import { FaJava } from 'react-icons/fa6';
import {
  SiC,
  SiCplusplus,
  SiDocker,
  SiGit,
  SiGithub,
  SiLinux,
  SiN8N,
  SiPython,
  SiSqlite,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { SKILL_CATEGORIES, type SkillIconKey } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

function SkillIcon({ icon }: { icon: SkillIconKey }) {
  switch (icon) {
    case 'python':
      return <SiPython size={17} />;
    case 'c':
      return <SiC size={17} />;
    case 'cpp':
      return <SiCplusplus size={17} />;
    case 'java':
      return <FaJava size={17} />;
    case 'git':
      return <SiGit size={17} />;
    case 'github':
      return <SiGithub size={17} />;
    case 'vscode':
      return <VscVscode size={17} />;
    case 'n8n':
      return <SiN8N size={18} />;
    case 'sqlite':
      return <SiSqlite size={17} />;
    case 'docker':
      return <SiDocker size={17} />;
    case 'linux':
      return <SiLinux size={17} />;
    case 'rest':
      return <Webhook size={17} />;
    case 'antigravity':
      return <Orbit size={17} />;
    case 'ml':
      return <BrainCircuit size={17} />;
    case 'dl':
      return <Network size={17} />;
    case 'genai':
      return <Sparkles size={17} />;
    case 'prompt':
      return <MessageSquareCode size={17} />;
    case 'nlp':
      return <Languages size={17} />;
    case 'cv':
      return <ScanEye size={17} />;
    case 'agents':
      return <Bot size={17} />;
    case 'vibecoding':
      return <Wand2 size={17} />;
    case 'dsa':
      return <GitFork size={17} />;
    case 'algorithms':
      return <Workflow size={17} />;
    case 'oop':
      return <Blocks size={17} />;
    case 'dbms':
      return <Database size={17} />;
    case 'os':
      return <Cpu size={17} />;
    case 'networks':
      return <Share2 size={17} />;
  }
}

export function Skills() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>(0.08);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filterTabs = useMemo(
    () => [
      { id: 'all', label: 'All' },
      ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.title })),
    ],
    []
  );

  const visibleCategories = useMemo(() => {
    if (activeCategory === 'all') return SKILL_CATEGORIES;
    return SKILL_CATEGORIES.filter((c) => c.id === activeCategory);
  }, [activeCategory]);

  return (
    <section id="skills" className="section">
      <div ref={ref} className={`container reveal ${visible ? 'is-visible' : ''}`}>
        <div className="section-header-row skills-header">
          <div>
            <p className="eyebrow">// TECHNICAL SKILLS</p>
            <h2 className="section-title">Stack &amp; Foundations</h2>
          </div>
          <p className="section-subtitle" style={{ maxWidth: '400px' }}>
            Languages, AI disciplines, engineering tools, and core computer science areas I work
            with.
          </p>
        </div>

        <div className="skills-filter-bar" role="tablist" aria-label="Filter skills by category">
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-pill ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          className={`skills-bento ${activeCategory !== 'all' ? 'skills-bento--single' : ''}`}
          role="tabpanel"
        >
          {visibleCategories.map((category, idx) => (
            <article
              key={category.id}
              className={`skill-group-card ${
                activeCategory === 'all' && category.span === 'wide'
                  ? 'skill-group-card--wide'
                  : ''
              }`}
              style={{ animationDelay: `${idx * 45}ms` }}
            >
              <div className="skill-group-card__glow" aria-hidden="true" />
              <div className="skill-group-card__header">
                <div>
                  <h3 className="skill-group-card__title">{category.title}</h3>
                  <p className="skill-group-card__sub">{category.subtitle}</p>
                </div>
                <span className="skill-count-pill" aria-label={`${category.skills.length} items`}>
                  {category.skills.length}
                </span>
              </div>

              <ul className="skill-chip-grid" aria-label={category.title}>
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="skill-chip"
                    style={
                      skill.accent
                        ? ({ '--skill-accent': skill.accent } as React.CSSProperties)
                        : undefined
                    }
                  >
                    <span className="skill-chip__icon" aria-hidden="true">
                      <SkillIcon icon={skill.icon} />
                    </span>
                    <span className="skill-chip__label">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
