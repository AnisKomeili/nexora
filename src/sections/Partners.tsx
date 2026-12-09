
type Partner = {
  name: string
  mark: string
  style: string
}

const partners: Partner[] = [
  { name: 'NORTHSTAR', mark: '✳', style: 'text-3xl' },
  { name: 'VERTEX', mark: '△', style: 'text-4xl' },
  { name: 'MONOLITH', mark: '▥', style: 'text-3xl' },
  { name: 'PRIME ESTATE', mark: '◈', style: 'text-3xl' },
  { name: 'URBANIX', mark: '⌘', style: 'text-3xl' },
  { name: 'LANDMARK', mark: '⬡', style: 'text-3xl' },
]

function Partners() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 pt-4 pb-20 lg:px-12">

      <div className="grid grid-cols-2 items-center gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">

        {partners.map((partner) => (
          <div
            key={partner.name}
            className="group flex items-center justify-center gap-2 text-[#34383B] transition-all duration-300 hover:-translate-y-1 hover:text-black"
          >
            <span className={`${partner.style} font-bold leading-none text-[#777D80] transition-colors duration-300 group-hover:text-[#17191B]`}>
              {partner.mark}
            </span>

            <span className="whitespace-nowrap text-[11px] font-bold tracking-wider sm:text-xs">
              {partner.name}
            </span>
          </div>
        ))}

      </div>

    </section>
  )
}

export default Partners
