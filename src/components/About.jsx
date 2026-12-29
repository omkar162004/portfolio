import { GraduationCap, MapPin } from 'lucide-react'
import { content, profile, skills } from '../data/portfolioData'
import { SectionTitle } from './Shared'

function Education() {
  return (
    <div className="relative self-start rounded-md border border-line p-6 lg:p-8">
      <h3 className="eyebrow flex items-center gap-3 text-accent">
        <GraduationCap size={24} aria-hidden="true" /> Education
      </h3>
      <p className="mt-5 mb-1 font-bold text-2xl tracking-tight">{profile.degree}</p>
      <p>{profile.college}</p>
      <p className="my-5 border-y border-line py-4 text-sm font-semibold">
        {profile.year} / {profile.semester} <span className="text-accent mx-1">·</span>{' '}
        <span className="whitespace-nowrap">Class of {profile.graduation}</span>
      </p>
      <p className="flex items-center gap-2 text-sm">
        <MapPin size={17} className="text-accent" aria-hidden="true" />{profile.city}
      </p>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="border-y border-line">
      <div className="wrap block-section">
        <SectionTitle number="02">About</SectionTitle>
        <div className="grid gap-8 md:grid-cols-[1.15fr_1fr] lg:gap-24">
          <div>
            <h3 className="text-[clamp(1.85rem,3vw,3.15rem)] font-semibold tracking-[-0.05em] leading-[1.1] text-balance">
              {content.aboutHeading}
            </h3>
            {content.about.map(text => (
              <p key={text} className="mt-5 text-neutral-700 leading-relaxed lg:text-lg">{text}</p>
            ))}
          </div>
          <Education />
        </div>
        {skills.length > 0 && (
          <section className="mt-10">
            <h3 className="text-2xl font-bold">Skills</h3>
            <ul className="mt-4 flex flex-wrap gap-3">
              {skills.map(skill => <li key={skill} className="badge">{skill}</li>)}
            </ul>
          </section>
        )}
      </div>
    </section>
  )
}
