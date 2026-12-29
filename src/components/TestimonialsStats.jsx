import './TestimonialsStats.css'

const STATS = [
  { value: '40%', label: 'Faster triage' },
  { value: '12k+', label: 'Teams shipping' },
  { value: '99.9%', label: 'Uptime SLA' },
]

export default function TestimonialsStats() {
  return (
    <section className="tstats" aria-label="Results">
      <figure className="tstats__quote">
        <blockquote className="tstats__text">
          &quot;Our cycle time dropped 40% in the first
          <br />
          quarter after switching to Oodstudio.&quot;
        </blockquote>
        <figcaption className="tstats__by">
          Elena Vasquez · VP Engineering, Brightline
        </figcaption>
      </figure>

      <span className="tstats__divider" aria-hidden="true" />

      <dl className="tstats__grid">
        {STATS.map((stat) => (
          <div key={stat.label} className="stat">
            <dt className="stat__value">{stat.value}</dt>
            <dd className="stat__label">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
