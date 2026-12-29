import { ArrowUpRight } from 'lucide-react'
import { content, projects, socials } from '../data/portfolioData'
import { SectionTitle } from './Shared'

function ComingSoon() {
  return (
    <div className="coming relative flex flex-col items-start rounded-md border border-line md:flex-row md:items-center">
      <div className="status flex items-center justify-center gap-3">
        <span className="target" aria-hidden="true" />
        <span className="badge">In progress</span>
      </div>
      <div className="project-copy">
        <h3 className="font-bold tracking-[-0.04em] leading-tight">
          {content.projectsHeading} <span className="text-accent">— {content.projectsAccent}</span>
        </h3>
        <p className="mt-2 text-sm leading-relaxed lg:text-base">{content.projectsNote}</p>
      </div>
      <a href={socials.GitHub} className="circle-link" aria-label="Visit Omkar’s GitHub" title="Visit GitHub">
        <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  )
}

function ProjectCard({ project }) {
  const { title, problem, screenshot, tech, role, result, github, demo, caseStudy } = project
  return (
    <article className="rounded-md border border-line p-6 md:p-9 grid items-start gap-6 md:grid-cols-2">
      {screenshot?.src && <img {...screenshot} className="w-full rounded" loading="lazy" />}
      <div className="space-y-4">
        <h3 className="text-3xl font-bold tracking-tight">{title}</h3>
        <p>{problem}</p>
        <p className="font-semibold text-accent">{tech.join(' · ')}</p>
        <p><strong>My role</strong> — {role}</p>
        <p><strong>Result</strong> — {result}</p>
        <div className="flex flex-wrap gap-4">
          {github && <a className="button" href={github}>GitHub <ArrowUpRight /></a>}
          {demo && <a className="button primary" href={demo}>Live demo <ArrowUpRight /></a>}
        </div>
        {caseStudy && (
          <details className="border-t border-line pt-3">
            <summary className="font-semibold cursor-pointer py-3">Case study</summary>
            <dl className="[&_dt]:font-semibold [&_dt]:mt-3">
              <dt>Problem</dt><dd>{problem}</dd>
              <dt>Data</dt><dd>{caseStudy.data}</dd>
              <dt>Approach</dt><dd>{caseStudy.approach}</dd>
              <dt>Result</dt><dd>{result}</dd>
              <dt>What I learned</dt><dd>{caseStudy.learned}</dd>
            </dl>
          </details>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="wrap block-section">
      <SectionTitle number="01">Projects</SectionTitle>
      {projects.length === 0 ? <ComingSoon /> : (
        <div className="grid gap-6">
          {projects.map(project => <ProjectCard key={project.title} project={project} />)}
        </div>
      )}
    </section>
  )
}
