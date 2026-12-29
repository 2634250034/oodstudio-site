import './TestimonialsRow1.css'

const TESTIMONIALS = [
  {
    quote: '"We replaced three tools with Oodstudio\nin a week. Planning finally happens in\none place."',
    name: 'Maya Chen',
    role: 'Head of Product, Northwind',
  },
  {
    quote:
      '"The keyboard-first flow is the first\ntracker my team actually enjoys\nupdating."',
    name: 'Daniel Ortiz',
    role: 'Engineering Manager, Halcyon',
  },
  {
    quote: '"Automations closed the gap between\nour roadmap and what we shipped."',
    name: 'Priya Raman',
    role: 'Director of PMO, Lumen Labs',
  },
]

export default function TestimonialsRow1() {
  return (
    <section className="t1" id="customers" aria-label="Customer stories">
      {TESTIMONIALS.map((item) => (
        <figure key={item.name} className="tcard">
          <blockquote className="tcard__quote">{item.quote}</blockquote>
          <figcaption className="tcard__author">
            <span className="tcard__avatar" aria-hidden="true" />
            <span className="tcard__meta">
              <span className="tcard__name">{item.name}</span>
              <span className="tcard__role">{item.role}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </section>
  )
}
