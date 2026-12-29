import { Github, Linkedin, Mail } from 'lucide-react'
import { navigation, profile, socials } from '../data/portfolioData'

export function Brand({ onNavigate }) {
  return (
    <a href="#home" onClick={onNavigate} className="brand inline-flex items-center font-extrabold tracking-[-0.055em]">
      {profile.name}<span className="text-accent">.</span>
    </a>
  )
}

export function NavLinks({ onNavigate }) {
  return navigation.map(label => (
    <a key={label} href={'#' + label.toLowerCase()} onClick={onNavigate}>
      {label}
    </a>
  ))
}

const icons = { GitHub: Github, LinkedIn: Linkedin, Email: Mail }

export function SocialLinks({ compact = false }) {
  return (
    <div className={compact ? 'flex -ml-2.5 gap-2' : 'flex flex-wrap gap-x-5'}>
      {Object.entries(socials).map(([name, url]) => {
        const Icon = icons[name]
        return (
          <a key={name} href={url} aria-label={name} title={name}
            className="inline-flex items-center justify-center gap-2">
            <Icon size={compact ? 21 : 17} strokeWidth={1.9} aria-hidden="true" />
            {!compact && name}
          </a>
        )
      })}
    </div>
  )
}

export function SectionTitle({ number, children }) {
  return (
    <h2 className="section-title flex items-center font-bold tracking-[-0.045em]">
      <span aria-hidden="true" className="section-number text-accent">{number}</span>
      {children}<span className="text-accent">.</span>
    </h2>
  )
}
