import homeBackground from '../assets/home-page-bg.png'

const HomePage = () => {
  return (
    <section
      className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-cover bg-[position:78%_center] sm:bg-[position:72%_center] lg:bg-[position:center]"
      style={{ backgroundImage: `url(${homeBackground})` }}
      id="home"
    >
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#09070d]/100 via-[#09070d]/85 to-[#09070d]/65 sm:via-[#09070d]/55 md:via-[#09070d]/55" />
      <div className="page-container section-spacing relative z-10 flex min-h-[calc(100svh-5rem)] items-center">
        <div className="max-w-3xl">
        <p className="section-kicker">Cinematic Deepali · Photography & Films</p>
        <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">
          Your moments,
          <span className="block bg-gradient-to-r from-purple-300 to-fuchsia-500 bg-clip-text text-transparent">
            beautifully told.
          </span>
        </h1>
        <p className="section-description mt-6 sm:text-lg lg:w-full xl:w-full md:w-[400px] sm:w-[400px]" style={{ color: 'var(--text-white)'}}>
          We turn the moments that matter into photographs and films you can
          return to for a lifetime. From joyful celebrations to intimate
          milestones, every story deserves to feel like yours.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a className="primary-button" href="#services">Explore our services</a>
          <a
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-purple-300/50 px-5 font-semibold text-white transition-colors hover:border-purple-300 hover:bg-purple-500/20"
            href="#contact"
          >
            Get in touch
          </a>
        </div>
        </div>
      </div>
    </section>
  )
}

export default HomePage