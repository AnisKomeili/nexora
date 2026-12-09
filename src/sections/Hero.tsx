
function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto mt-6 flex min-h-[520px] max-w-[1400px] items-center overflow-hidden rounded-3xl bg-brand-charcoal px-8 py-20 sm:px-12 lg:min-h-[600px] lg:px-16"
    >
      {/* Background Image */}
      <img
        src="/images/hero-building.png"
        alt="Modern commercial architecture"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-2xl text-white">

        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-brand-bronze sm:text-sm">
          Commercial Real Estate & Investment
        </p>

        <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
          Real Estate
          <br />
          For Business
        </h1>

        <div className="mt-7 flex items-start gap-4">
          <div className="mt-1 h-12 w-[2px] shrink-0 bg-brand-bronze" />

          <p className="max-w-lg text-sm leading-7 text-white/80 sm:text-base">
            Discover premium commercial properties.
            We help businesses find, acquire and manage
            the right spaces for their future.
          </p>
        </div>

        <a
          href="#contact"
          className="mt-9 inline-flex items-center gap-4 rounded-full bg-brand-petrol px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-bronze hover:text-brand-charcoal"
        >
          Let's Work Together
          <span aria-hidden="true">↗</span>
        </a>

      </div>
    </section>
  )
}

export default Hero
