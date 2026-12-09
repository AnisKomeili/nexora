
const reviews = [
  {
    name: 'Alex Morgan',
    role: 'Commercial Property Investor',
    initials: 'AM',
    number: '01',
    featured: true,
    text: 'The entire process was smooth and professional. The team understood our requirements, offered valuable insights, and helped us find exactly what we were looking for.',
  },
  {
    name: 'Sarah Mitchell',
    role: 'Business Owner',
    initials: 'SM',
    number: '02',
    featured: false,
    text: 'Excellent service from the first consultation to the final agreement. Their attention to detail and market knowledge made everything easier.',
  },
  {
    name: 'Daniel Wilson',
    role: 'Real Estate Investor',
    initials: 'DW',
    number: '03',
    featured: false,
    text: 'A reliable team with a clear understanding of the market. Communication was excellent, and every step was handled with great care.',
  },
]

function Reviews() {
  return (
    <section
      id="reviews"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      {/* Section Heading */}
      <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[3px] text-brand-petrol">
            Client experiences
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-charcoal sm:text-4xl">
            Built on trust.
            <br className="hidden sm:block" />
            Backed by experience.
          </h2>
        </div>

        <p className="max-w-sm text-sm leading-7 text-brand-muted">
          Every successful partnership begins with understanding.
          Here's what our clients have to say about working with NEXORA.
        </p>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_0.85fr]">

        {/* Featured Review */}
        <article className="group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[24px] bg-brand-charcoal p-7 text-white transition-transform duration-300 hover:-translate-y-1 sm:min-h-[410px] sm:p-10">

          {/* Decorative Circles */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/[0.07]" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[10px] font-medium uppercase tracking-[2.5px] text-white/50">
              Featured review
            </span>

            <span className="text-xs tabular-nums text-white/40">
              01 / 03
            </span>
          </div>

          <div className="relative z-10 mt-10">
            <div className="mb-7 flex items-center gap-1 text-brand-bronze">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-base">
                  ★
                </span>
              ))}
            </div>

            <span className="block font-serif text-6xl leading-[0.5] text-brand-bronze/80">
              “
            </span>

            <p className="mt-5 max-w-xl text-lg font-medium leading-8 text-white sm:text-xl sm:leading-9">
              {reviews[0].text}
            </p>
          </div>

          <div className="relative z-10 mt-10 flex items-center justify-between border-t border-white/15 pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xs font-semibold text-white">
                {reviews[0].initials}
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  {reviews[0].name}
                </h3>

                <p className="mt-1 text-[11px] text-white/50">
                  {reviews[0].role}
                </p>
              </div>
            </div>

            <span className="text-xs text-white/30">
              NEXORA
            </span>
          </div>
        </article>

        {/* Secondary Reviews */}
        <div className="grid grid-rows-2 gap-4">

          {reviews.slice(1).map((review) => (
            <article
              key={review.number}
              className="group flex min-h-[240px] flex-col justify-between rounded-[24px] border border-brand-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-petrol/40 hover:shadow-[0_12px_35px_rgba(32,37,37,0.06)] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-brand-bronze">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className="text-xs">
                        ★
                      </span>
                    ))}
                  </div>

                  <span className="text-[11px] tabular-nums text-[#B5B5B0]">
                    {review.number}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-7 text-[#626262]">
                  {review.text}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-brand-border pt-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9EFEE] text-xs font-semibold text-brand-petrol">
                  {review.initials}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-brand-charcoal">
                    {review.name}
                  </h3>

                  <p className="mt-1 text-[11px] text-brand-muted">
                    {review.role}
                  </p>
                </div>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Reviews
