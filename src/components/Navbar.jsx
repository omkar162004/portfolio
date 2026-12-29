import { useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { resumeUrl, socials } from '../data/portfolioData'
import { Brand, NavLinks } from './Shared'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  function closeMenu() {
    setOpen(false)
  }

  function handleEscape(event) {
    if (open && event.key === 'Escape') {
      closeMenu()
      toggle.current.focus()
    }
  }

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white"
      onKeyDown={handleEscape}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
      }}>
      <div className="wrap flex h-(--header) items-center justify-between">
        <Brand onNavigate={closeMenu} />
        <button type="button" ref={toggle} className="grid place-items-center md:hidden -mr-2"
          onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? 'menu flex' : 'menu hidden md:flex'}>
          <NavLinks onNavigate={closeMenu} />
          {resumeUrl && <a href={resumeUrl} onClick={closeMenu}>Resume <ArrowUpRight size={18} /></a>}
          <a href={socials.Email} aria-label="Email Omkar" className="quick-mail" onClick={closeMenu}>
            <ArrowUpRight size={21} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  )
}
