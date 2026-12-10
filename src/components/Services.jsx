const services = [
   {
    number: '01',
    title: 'Celebrity Photo & Video Cinematic',
    description: 'Photo and video coverage for celebrity appearances and events.',
  },
  {
    number: '02',
    title: 'Maternity Cinematic',
    description: 'Photography and video to capture this special chapter.',
  },
  {
    number: '03',
    title: 'Wedding Function Shoots',
    description: 'Candid coverage of your celebrations and the moments in between.',
  },
  {
    number: '04',
    title: 'Pre-Wedding Cinematic',
    description: 'A personal photo and film story before your wedding day.',
  },
  {
    number: '05',
    title: 'Grand Opening Cinematic',
    description: 'Photo and video coverage for your launch and opening celebrations.',
  },
  {
    number: '06',
    title: 'Baby Shoots',
    description: 'Natural photos and videos to remember your little one’s milestones.',
  },
  {
    number: '07',
    title: 'Fashion Model Cinematic',
    description: 'Creative photo and video shoots for fashion and model portfolios.',
  },
  {
    number: '08',
    title: 'New Car Cinematic',
    description: 'A polished photo and video feature for your new car.',
  },
]

const ServiceCard = ({ number, title, description }) => (
  <article className="surface-card group min-h-52 p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-400/50 hover:shadow-[0_18px_50px_rgba(126,34,206,0.14)] sm:p-7">
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-purple-500/15 text-sm font-bold text-purple-300">
      {number}
    </span>
    <h3 className="mt-5 text-lg font-semibold leading-snug text-white sm:text-xl">{title}</h3>
    <p className="mt-3 text-sm leading-6 text-zinc-400">{description}</p>
  </article>
)

const Services = () => {
  return (
    <section className="border-y border-purple-400/10 bg-[#0d0a12] pt-12 pb-8" id="services">
      <div className="page-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-kicker">What we capture</p>
          <h2 className="section-title">Our Services</h2>
          <p className="section-description mx-auto mt-4">
            Candid photo and video services for your special moments, available
            across Pune.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.number} {...service} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="mb-4 text-sm text-zinc-400">For package details, contact us.</p>
          <a className="primary-button" href="#contact">Contact Us</a>
        </div>
      </div>
    </section>
  )
}

export default Services