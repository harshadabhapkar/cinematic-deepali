import { Mail, MapPin, Phone } from 'lucide-react'

const email = 'mulikdeepali05@gmail.com'
const callNumber = '9145220505'

const ContactUs = () => (
  <section id="contact" className="section-spacing bg-zinc-950">
    <div className="page-container">
      <div className="mb-10 text-center">
        <p className="section-kicker">Let’s make it memorable</p>
        <h2 className="section-title">Contact Us</h2>
        <p className="section-description mx-auto mt-4">
          Get in touch to discuss your shoot, ask a question, or start planning
          your next cinematic story.
        </p>
      </div>

      <div className="grid max-w-full gap-4 md:grid-cols-3">
        <div className="surface-card flex flex-col items-center gap-4 p-6 text-center transition-colors hover:border-purple-400/50">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/15 text-purple-300">
            <Phone aria-hidden="true" size={22} />
          </span>
          <span>
            <span className="block font-semibold text-white">Contact Us</span>
            <a
              href={`tel:+91${callNumber}`}
              className="mt-1 block text-sm text-zinc-400"
            >
              +91 {callNumber}
            </a>
          </span>
          <a
            href={`https://wa.me/${callNumber}`}
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            Chat with Us
          </a>
        </div>

        <a
          href={`mailto:${email}`}
          className="surface-card flex flex-col items-center gap-4 p-6 text-center transition-colors hover:border-purple-400/50"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/15 text-purple-300">
            <Mail aria-hidden="true" size={22} />
          </span>
          <span>
            <span className="block font-semibold text-white">Email Us</span>
            <span className="mt-1 block break-all text-sm text-zinc-400">
              {email}
            </span>
          </span>
        </a>

        <div className="surface-card flex flex-col items-center gap-4 p-6 text-center transition-colors hover:border-purple-400/50">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/15 text-purple-300">
            <MapPin aria-hidden="true" size={22} />
          </span>
          <span>
            <span className="block font-semibold text-white">Our Location</span>
            <span className="mt-1 block text-sm text-zinc-400">
              Pune, Maharashtra
            </span>
          </span>
        </div>
      </div>
    </div>
  </section>
)

export default ContactUs
