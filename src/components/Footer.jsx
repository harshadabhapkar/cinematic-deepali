
import { MapPin, Phone } from 'lucide-react'
import logo from '../assets/cd-logo.png'
import Instagram from '../assets/instagram.png'
import WhatsApp from '../assets/watsup.png'
import Gmail from '../assets/gmail.png'

const Footer = ({ email }) => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Our Cinematic', href: '#our-cinematics' },
    { name: 'Contact Us', href: '#contact' },
  ]

  const socialLinks = [
    {
      label: 'Instagram',
      image: Instagram,
      href: 'https://www.instagram.com/cinematic_deepali05',
    },
    {
      label: 'WhatsApp',
      image: WhatsApp,
      href: 'https://wa.me/9145220505',
    },
  ]

  return (
    <footer className="site-footer mt-10 w-full bg-[#17121F] pt-12 text-white">
      <div className="page-container flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="flex min-w-0 flex-col items-start gap-3">
          <a href="#home">
            <img
              src={logo}
              alt="Cinematic Deepali"
              className="h-14 w-40 object-cover object-left"
            />
          </a>

          <p className="text-sm text-zinc-400">
            Capturing Moments. Creating Memories.
          </p>

          <p className="flex items-center gap-2 text-sm text-zinc-400">
            <MapPin size={17} className="text-purple-300" />
            Pune, Maharashtra
          </p>
          <p className="flex items-center gap-2 text-sm text-zinc-400">
            <Phone size={17} className="text-purple-300" />
            9145220505
          </p>

        </div>

        <div className="min-w-0">
          <h2 className="mb-4 text-sm font-semibold text-purple-400">
            Quick Links
          </h2>

          <nav className="flex flex-col items-start gap-3">
            {quickLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-zinc-400 transition hover:text-purple-300"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="min-w-0">
          <h2 className="mb-4 text-sm font-semibold text-purple-400">
            Connect With Us
          </h2>

          <div className="flex flex-wrap items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex shrink-0 items-center justify-center transition hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-300"
              >
                <img
                  src={social.image}
                  alt=""
                  className="h-8 w-8 object-cover"
                />
              </a>
            ))}
            <a
              href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(email)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email"
              className="inline-flex shrink-0 items-center justify-center transition hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-300"
            >
              <img src={Gmail} alt="" className="h-7 w-7 object-cover" />
            </a>
          </div>
        </div>
      </div>

      <div className="page-container mt-10 w-full border-t border-purple-300/10 py-5">
        <p className="text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Cinematic Deepali.
          All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
