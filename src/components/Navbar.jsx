import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/cd-logo.png'

const defaultLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Cinematic', href: '#our-cinematics' },
  { label: 'Contact Us', href: '#contact' },
]

const Navbar = ({ links = defaultLinks, logoSrc = logo, brand = 'Cinematic Deepali' }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState(
    () => window.location.hash || defaultLinks[0].href,
  )

  useEffect(() => {
    const updateActiveLink = () => {
      setActiveHref(window.location.hash || defaultLinks[0].href)
    }

    window.addEventListener('hashchange', updateActiveLink)
    return () => window.removeEventListener('hashchange', updateActiveLink)
  }, [])

  return (
    <header className="site-header sticky top-0 z-50" id="header">
      <div className="page-container flex min-h-20 items-center justify-between gap-4">
        <a href="#home" aria-label={`${brand} home`} className="shrink-0">
          <img src={logoSrc} alt={brand} className="w-auto object-contain h-16" />
        </a>

        <button
          type="button"
          className="rounded-lg border border-purple-400/30 p-2 text-purple-200 hover:bg-purple-500/10 md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen
            ? <X aria-hidden="true" size={22} />
            : <Menu aria-hidden="true" size={22} />}
        </button>

        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-b border-purple-400/20 bg-[#09070d] px-5 py-3 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map(({ label, href }) => (
            <a
              href={href}
              key={href}
              aria-current={activeHref === href ? 'location' : undefined}
              className={`rounded-md border px-3 py-1 text-sm font-medium transition-colors lg:rounded-none lg:border-x-0 lg:border-t-0 lg:border-b-4 lg:px-0 ${
                activeHref === href
                  ? 'border-purple-400/60 bg-purple-500/10 text-purple-200 lg:border-b-purple-900 xl:border-b-purple-900 md:border-b-purple-900 lg:bg-transparent lg:text-inherit'
                  : 'border-transparent text-zinc-200 hover:text-purple-300'
              }`}
              onClick={() => {
                setActiveHref(href)
                setMenuOpen(false)
              }}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar