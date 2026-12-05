import { ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { faqs } from '@/lib/site-data'
import { SectionHeading } from './section-heading'

const details = [
  {
    icon: MapPin,
    label: 'Main Office',
    value: 'DOST Compound, General Santos Avenue, Bicutan, Taguig City, Metro Manila',
  },
  { icon: Phone, label: 'Trunk Line', value: '(02) 8837-2071 to 82' },
  { icon: Mail, label: 'Email', value: 'publicassistance@dost.gov.ph' },
  { icon: Clock, label: 'Office Hours', value: 'Monday to Friday, 8:00 AM – 5:00 PM' },
]

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-28 bg-background">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-20 md:px-6 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="contact-title"
            eyebrow="Contact Us"
            title="Public assistance desk"
            description="Reach the Department for inquiries about programs, scholarships, and services. Regional and provincial offices can also assist you directly."
          />

          <ul className="flex flex-col divide-y rounded-xl border">
            {details.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-start gap-4 p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
                  <p className="mt-1 font-medium">{value}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="rounded-xl bg-primary p-6 text-primary-foreground">
            <p className="font-display text-lg font-bold">In an emergency, call 911.</p>
            <p className="mt-1 text-sm leading-relaxed text-primary-foreground/85">
              For weather and seismic warnings, follow the official DOST-PAGASA and DOST-PHIVOLCS channels.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="text-xl font-bold">Frequently asked questions</h3>
          <div className="flex flex-col gap-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-xl border bg-card open:bg-muted">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDown
                    className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
