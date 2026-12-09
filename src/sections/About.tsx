
type Stat = {
  value: string
  label: string
}

const stats: Stat[] = [
  {
    value: '12+',
    label: 'Years in the market',
  },
  {
    value: '1500+',
    label: 'Successful deals',
  },
  {
    value: '5000+',
    label: 'Properties in our database',
  },
  {
    value: '98%',
    label: 'Client satisfaction',
  },
]

function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1400px] px-6 pt-24 pb-10 lg:px-12 lg:pt-32 lg:pb-12"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">

        {/* About Content */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
            Who We Are
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-[#17191B] sm:text-5xl">
            About Us
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-8 text-gray-600 sm:text-base">
            NEXORA is a commercial real estate company dedicated
            to helping businesses find the right spaces for their
            ambitions.

            <br /><br />

            From office spaces and warehouses to investment
            opportunities and land plots, we provide professional
            guidance throughout every stage of the real estate
            journey.
          </p>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 self-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <h3 className="text-4xl font-bold tracking-tight text-[#17191B] sm:text-5xl">
                {stat.value}
              </h3>

              <p className="mt-2 text-xs leading-6 text-gray-500 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default About
