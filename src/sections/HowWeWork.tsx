
const steps = [
  {
    number: '01',
    icon: 'chat',
    title: 'Free consultation',
    description:
      'We understand your needs, goals and budget to define the right property strategy.',
  },
  {
    number: '02',
    icon: 'search',
    title: 'Property search and selection',
    description:
      'We find verified properties that match your requirements and business goals.',
  },
  {
    number: '03',
    icon: 'sliders',
    title: 'Viewing and assessment',
    description:
      'We arrange viewings and help you evaluate each property with confidence.',
  },
  {
    number: '04',
    icon: 'document',
    title: 'Document verification',
    description:
      'We carefully review ownership records and all essential legal documents.',
  },
  {
    number: '05',
    icon: 'handshake',
    title: 'Transaction support',
    description:
      'We guide you through negotiations, contracts and the final transaction.',
  },
]

function StepIcon({ type }: { type: string }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" {...common}>
      {type === 'chat' && (
        <>
          <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
          <path d="M8 12h.01M12 12h.01M16 12h.01" />
        </>
      )}

      {type === 'search' && (
        <>
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4 4" />
        </>
      )}

      {type === 'sliders' && (
        <>
          <path d="M4 6h16M4 12h16M4 18h16" />
          <circle cx="9" cy="6" r="2" fill="#111" />
          <circle cx="15" cy="12" r="2" fill="#111" />
          <circle cx="8" cy="18" r="2" fill="#111" />
        </>
      )}

      {type === 'document' && (
        <>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
          <path d="M14 2v6h6M8 13h8M8 17h8" />
        </>
      )}

      {type === 'handshake' && (
        <>
          <path d="m3 12 4-4 4 2 3-2 7 4-5 7-5-3-3 2-5-6Z" />
          <path d="m7 8 3-3 5 1 3 2M8 14l4 3M11 12l5 4M14 10l5 3" />
        </>
      )}
    </svg>
  )
}

function HowWeWork() {
  return (
    <section
      id="how-we-work"
      className="py-16 sm:py-20 lg:py-24"
    >
      {/* Heading */}
      <div className="mb-8 max-w-md">
        <h2 className="text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
          How we work
        </h2>

        <p className="mt-3 text-sm leading-6 text-[#777777]">
          We have made the process of working with us as simple and
          transparent as possible.
        </p>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">

        {/* Image */}
        <div className="relative">
          <div className="h-[320px] overflow-hidden rounded-[22px] bg-[#E5E5E3] sm:h-[380px] lg:h-[460px]">
            <img
              src="/images/how-we-work.jpg"
              alt="Modern commercial architecture"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Floating Circle */}
          <div className="absolute -right-3 top-5 flex h-24 w-24 items-center justify-center rounded-full bg-[#AAB6BA] p-3 text-center text-[11px] font-medium leading-4 text-white shadow-md sm:-right-4 sm:h-28 sm:w-28">
            Free
            <br />
            consultation
          </div>
        </div>

        {/* Equal Height Steps */}
        <div className="flex flex-col lg:grid lg:h-[460px] lg:grid-rows-5">

          {steps.map((step, index) => (
            <article
              key={step.number}
              className={`group flex min-h-[92px] items-center gap-4 border-b border-[#D8D8D5] py-4 last:border-b-0 sm:gap-5 lg:min-h-0 lg:py-0 ${
                index === 0 ? 'lg:pt-0' : ''
              }`}
            >
              {/* Icon */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white transition-colors duration-300 group-hover:bg-[#555555]">
                <StepIcon type={step.icon} />
              </div>

              {/* Text */}
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-bold leading-5 text-[#171717] sm:text-[15px]">
                  {step.title}
                </h3>

                <p className="mt-1 line-clamp-2 text-[11px] leading-[18px] text-[#777777] sm:text-xs">
                  {step.description}
                </p>
              </div>

              {/* Number */}
              <span className="hidden shrink-0 text-[11px] tabular-nums text-[#A0A0A0] sm:block">
                {step.number}
              </span>
            </article>
          ))}

        </div>
      </div>
    </section>
  )
}

export default HowWeWork
