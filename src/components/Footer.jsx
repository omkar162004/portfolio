import { profile } from '../data/portfolioData'
import { Brand, NavLinks, SocialLinks } from './Shared'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap py-8">
        <div className="flex flex-col justify-between gap-4 text-sm font-medium lg:flex-row lg:items-center">
          <div>
            <Brand />
            <p>{profile.role}</p>
          </div>
          <nav className="flex gap-5 items-center" aria-label="Footer"><NavLinks /></nav>
          <SocialLinks />
        </div>
        <div className="mt-6 border-t border-line pt-6 flex flex-wrap justify-between gap-3 text-xs text-neutral-700">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>{profile.city}, {profile.country}</p>
        </div>
      </div>
    </footer>
  )
}
