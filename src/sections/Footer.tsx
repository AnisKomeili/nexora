
const footerLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Property Catalog', href: '#catalog' },
  { label: 'How We Work', href: '#how-we-work' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact Us', href: '#contact' },
]

const services = [
  'Office Spaces',
  'Warehouse Properties',
  'Commercial Land',
  'Property Consultation',
  'Investment Support',
]

function Footer() {
  return (
    <footer className="bg-[#202525] text-white">

      {/* Main Footer */}
      <div className="mx-auto max-w-[1400px] px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr] lg:gap-10">

          {/* Brand */}
          <div className="max-w-xs">
            <a href="#" className="inline-flex items-center gap-3">
                <img
                    src="/images/nexora-logo.png"
                    alt="NEXORA"
                    className="h-12 w-auto max-w-[190px] object-contain"
                />
            </a>

            <p className="mt-6 text-sm leading-7 text-white/55">
              Your trusted partner in commercial real estate.
              We help businesses and investors find the right
              opportunities through expertise and transparency.
            </p>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-3 text-sm font-medium text-white transition-colors hover:text-white/60"
            >
              Let's work together
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/55 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold">
              Our Services
            </h3>

            <ul className="mt-6 space-y-4">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-white/55">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold">
              Get in Touch
            </h3>

            <p className="mt-6 max-w-[230px] text-sm leading-7 text-white/55">
              Have a project in mind?
              Let's discuss your next real estate opportunity.
            </p>

            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-white/60"
            >
              Contact our team
              <span aria-hidden="true">↗</span>
            </a>
          </div>

        </div>

        {/* Divider */}
        <div className="mt-14 border-t border-white/10 pt-6 sm:mt-16">

          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} NEXORA. All rights reserved.
            </p>

            <a
              href="#"
              className="text-xs text-white/40 transition-colors hover:text-white"
            >
              Back to top ↑
            </a>

          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer
