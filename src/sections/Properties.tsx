
import { properties } from '../data/properties'

const catalogCategories = [
  {
    category: 'Office Space',
    title: 'Office spaces',
    count: '4000+ properties',
  },
  {
    category: 'Warehouse',
    title: 'Warehouse spaces',
    count: '1000+ properties',
  },
  {
    category: 'Land Plot',
    title: 'Land plots',
    count: '2000+ properties',
  },
]

function Properties() {
  return (
    <section
      id="catalog"
      className="grid grid-cols-1 gap-10 py-16 sm:py-20 lg:grid-cols-[0.75fr_2.25fr] lg:items-start lg:gap-12 lg:py-24"
    >
      {/* Section Heading */}
      <div className="lg:sticky lg:top-32">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-bronze">
          Explore Our Portfolio
        </p>

        <h2 className="text-4xl font-semibold leading-tight tracking-tight text-brand-charcoal sm:text-5xl">
          Property
          <br />
          Catalog
        </h2>

        <p className="mt-5 max-w-[250px] text-sm leading-7 text-brand-muted">
          A carefully selected range of commercial properties
          designed to meet your business needs.
        </p>

        <div className="mt-8 h-[2px] w-16 bg-brand-bronze" />
      </div>

      {/* Property Cards */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-5">
        {catalogCategories.map((item, index) => {
          const property = properties.find(
            (property) => property.category === item.category
          )

          return (
            <article key={item.category} className="group min-w-0">
              <div className="relative aspect-[0.78] overflow-hidden rounded-2xl bg-brand-border">
                {property && (
                  <img
                    src={property.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Card Number */}
                <span className="absolute left-5 top-5 text-sm font-medium tracking-widest text-white">
                  0{index + 1}
                </span>

                {/* Category Label */}
                <span className="absolute bottom-5 left-5 rounded-full border border-white/40 bg-black/20 px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-md">
                  {item.category}
                </span>
              </div>

              {/* Card Information */}
              <div className="mt-5 border-b border-brand-border pb-5">
                <h3 className="text-lg font-semibold text-brand-charcoal transition-colors duration-300 group-hover:text-brand-petrol">
                  {item.title}
                </h3>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="text-xs tracking-wide text-brand-muted">
                    {item.count}
                  </p>

                  <span className="text-sm text-brand-bronze">
                    ↗
                  </span>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Properties
