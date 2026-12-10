import { useScrollReveal } from '../hooks/useScrollReveal';
import { PROJECTS } from '../data/projects';

const BASE = 'https://images.unsplash.com/photo';
function unsplash(id: string, w: number, h: number) {
  return `${BASE}-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
}

export default function Projects() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="projects" ref={ref} className="section-padding bg-surface">
      <div className="page-container">

        {/* 헤더 */}
        <div className="flex items-end justify-between mb-8 md:mb-16 reveal">
          <div>
            <span className="text-xs text-secondary font-display tracking-[0.3em]">SELECTED WORKS</span>
            <h2 className="mt-3 font-display font-light text-3xl md:text-4xl text-primary tracking-tight">
              대표 프로젝트
            </h2>
          </div>
          <span className="hidden md:block text-xs text-secondary font-display tracking-widest pb-1">
            {PROJECTS.length} Projects
          </span>
        </div>

        {/* 비대칭 그리드 */}
        <div className="grid md:grid-cols-12 gap-10 md:gap-6">

          {/* 프로젝트 1 — 대형 (7컬럼) */}
          <article className="md:col-span-7 reveal reveal-delay-1">
            <ProjectCard project={PROJECTS[0]} large />
          </article>

          {/* 프로젝트 2 — 소형 (5컬럼) + 하단 오프셋 */}
          <article className="md:col-span-5 md:mt-16 reveal reveal-delay-2">
            <ProjectCard project={PROJECTS[1]} />
          </article>

          {/* 프로젝트 3 — 소형 (5컬럼) */}
          <article className="md:col-span-5 md:mt-6 reveal reveal-delay-1">
            <ProjectCard project={PROJECTS[2]} />
          </article>

          {/* 프로젝트 4 — 대형 (7컬럼) + 상단 오프셋 */}
          <article className="md:col-span-7 md:-mt-10 reveal reveal-delay-2">
            <ProjectCard project={PROJECTS[3]} />
          </article>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, large = false }: { project: typeof PROJECTS[number]; large?: boolean }) {
  const imgSrc = unsplash(project.imageId, large ? 1200 : 900, large ? 800 : 700);

  return (
    <div className="group cursor-default">
      <div className="project-img-wrap overflow-hidden">
        <img
          src={imgSrc}
          alt={project.imageAlt}
          loading="lazy"
          className={`w-full object-cover ${large ? 'aspect-[4/3]' : 'aspect-[3/2]'}`}
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <span className="text-xs text-accent font-display tracking-[0.2em]">{project.category}</span>
          <h3 className="mt-1 font-display font-medium text-base md:text-lg text-primary">{project.title}</h3>
          <p className="mt-2 text-xs text-secondary leading-relaxed max-w-sm">{project.description}</p>
        </div>
        <span className="shrink-0 text-xs text-secondary/60 font-display mt-0.5">{project.year}</span>
      </div>
    </div>
  );
}
