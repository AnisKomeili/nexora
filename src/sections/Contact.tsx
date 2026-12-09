
import { useState, type FormEvent } from 'react'


function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  
 async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setIsSubmitting(true)
    setError('')

    const formData = new FormData(event.currentTarget)

    const contactData = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message'),
    }

    try {
        const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
        })

        const data = await response.json()

        if (!response.ok) {
        throw new Error(data.message || 'Something went wrong.')
        }

        setSubmitted(true)
    } catch (error) {
        setError(
        error instanceof Error
            ? error.message
            : 'Failed to send your message. Please try again.'
        )
    } finally {
        setIsSubmitting(false)
    }
    }


  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24"
    >
      {/* Heading */}
      <div className="mb-9 max-w-lg">
        <h2 className="text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
          Let's talk about your next move.
        </h2>

        <p className="mt-3 text-sm leading-6 text-[#777777]">
          Have a question or looking for the right property?
          We'd love to hear from you.
        </p>
      </div>

      {/* Contact Layout */}
      <div className="grid overflow-hidden rounded-[24px] bg-white shadow-[0_8px_35px_rgba(0,0,0,0.035)] lg:grid-cols-[0.85fr_1.15fr]">

        {/* Contact Information */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-[#202525] p-7 text-white sm:p-10 lg:min-h-[490px]">
          <div className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-12 -right-8 h-52 w-52 rounded-full border border-white/10" />

          <div className="relative z-10">
            <h3 className="text-2xl font-semibold tracking-tight">
              Get in touch
            </h3>

            <p className="mt-4 max-w-xs text-sm leading-7 text-white/60">
              Tell us what you're looking for.
              Our team is ready to help you explore
              the right real estate opportunities.
            </p>
          </div>

          <div className="relative z-10 mt-12 space-y-7">
            <div>
              <p className="text-xs font-medium uppercase tracking-[2px] text-white/40">
                Email
              </p>
              <p className="mt-2 text-sm text-white/85">
                Add your business email
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[2px] text-white/40">
                Phone
              </p>
              <p className="mt-2 text-sm text-white/85">
                Add your business phone
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[2px] text-white/40">
                Location
              </p>
              <p className="mt-2 text-sm text-white/85">
                Add your office address
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-12 border-t border-white/10 pt-5">
            <p className="text-xs tracking-wide text-white/40">
              NEXORA — Real Estate Solutions
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="p-7 sm:p-10 lg:p-12">
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-[#171717]">
              Send us a message
            </h3>

            <p className="mt-2 text-sm text-[#888888]">
              Fill in the form and tell us how we can help.
            </p>
          </div>

          {submitted ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E8EEE9] text-2xl text-[#526B59]">
                ✓
              </div>

              <h4 className="mt-5 text-lg font-semibold text-[#171717]">
                Thank you for reaching out!
              </h4>

              <p className="mt-2 max-w-xs text-sm leading-6 text-[#888888]">
                Your form has been completed successfully.
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-medium text-[#555555] underline underline-offset-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <>
            {error && (
                <p className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                </p>
             )}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-[#444444]">
                    Your name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="John Smith"
                    required
                    className="w-full rounded-xl border border-[#E6E5E1] bg-[#FAFAF9] px-4 py-3 text-sm outline-none transition-all placeholder:text-[#B5B5B0] focus:border-[#777777]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-[#444444]">
                    Email address
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    className="w-full rounded-xl border border-[#E6E5E1] bg-[#FAFAF9] px-4 py-3 text-sm outline-none transition-all placeholder:text-[#B5B5B0] focus:border-[#777777]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-2 block text-xs font-medium text-[#444444]">
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  required
                  className="w-full rounded-xl border border-[#E6E5E1] bg-[#FAFAF9] px-4 py-3 text-sm outline-none transition-all placeholder:text-[#B5B5B0] focus:border-[#777777]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-[#444444]">
                  Your message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  required
                  className="w-full resize-none rounded-xl border border-[#E6E5E1] bg-[#FAFAF9] px-4 py-3 text-sm outline-none transition-all placeholder:text-[#B5B5B0] focus:border-[#777777]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-brand-charcoal px-6 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-brand-petrol disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                {!isSubmitting && <span aria-hidden="true">→</span>}
              </button>
            </form>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
