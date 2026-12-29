import { Fragment } from 'react'
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import { content, profile, socials } from '../data/portfolioData'
import { SocialLinks } from './Shared'
import Artwork from './Artwork'

function Facts() {
  const facts = [profile.degree, profile.semester, 'Class of ' + profile.graduation, profile.city]
  return (
    <div className="border-y border-line">
      <ul className="wrap facts font-semibold tracking-tight">
        {facts.map((fact, index) => (
          <Fragment key={fact}>
            {index > 0 && <li className="divider" aria-hidden="true" />}
            <li>{fact}</li>
          </Fragment>
        ))}
      </ul>
    </div>
  )
}

export default function Hero() {
  const [ai, rest] = profile.role.split('/')
  return (
    <>
      <section aria-labelledby="intro" className="hero">
        <div className="wrap hero-grid">
          <div className="intro">
            <p className="eyebrow flex items-center gap-4">Portfolio — {profile.graduation}</p>
            <h1 id="intro">
              {content.greeting}<br />
              {profile.name.split(' ')[0]}<span className="text-accent">.</span>
            </h1>
            <p className="role">{ai}<span className="text-accent">/</span>{rest}</p>
            <p className="college">
              {profile.college} <span>·</span> Class of {profile.graduation} <span>·</span> {profile.city}
            </p>
            <div className="actions flex flex-wrap">
              <a href="#projects" className="button primary">View Projects <ArrowRight /></a>
              <a href={socials.GitHub} className="button"><Github /> GitHub <ArrowUpRight /></a>
            </div>
            <SocialLinks compact />
          </div>
          <Artwork />
        </div>
      </section>
      <Facts />
    </>
  )
}
