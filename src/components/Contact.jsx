import { ArrowUpRight, Mail } from 'lucide-react'
import { content, profile, socials } from '../data/portfolioData'
import { SectionTitle } from './Shared'

export default function Contact() {
  return (
    <section id="contact" className="wrap block-section">
      <SectionTitle number="03">Contact</SectionTitle>
      <div className="flex flex-wrap justify-between items-end gap-6">
        <div>
          <h3 className="font-bold text-[clamp(3.5rem,7vw,7rem)] tracking-[-0.07em] leading-none">
            {content.contactHeading}
          </h3>
          <a href={socials.Email} className="inline-flex items-center mt-3 font-medium text-accent text-[clamp(1rem,2.5vw,2rem)] tracking-tight hover:underline">
            {profile.email}
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-semibold max-sm:w-full">
          <a className="button primary max-sm:w-full" href={socials.Email}><Mail /> Email me</a>
          {['LinkedIn', 'GitHub'].map(name => (
            <a key={name} href={socials[name]} className="inline-flex items-center gap-1">
              {name}<ArrowUpRight size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
