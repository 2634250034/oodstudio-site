import './Integrations.css'

const TOOLS = [
  'Slack',
  'GitHub',
  'Figma',
  'Notion',
  'Sentry',
  'Zendesk',
  'Salesforce',
  'Jira',
]

export default function Integrations() {
  return (
    <section className="integrations" id="integrations">
      <h2 className="section-title">Works with the tools you already use</h2>
      <p className="section-sub">Integrations, API, and SSO out of the box.</p>

      <ul className="integrations__grid">
        {TOOLS.map((tool) => (
          <li key={tool} className="itile">
            <span className="itile__glyph" aria-hidden="true" />
            <span className="itile__name">{tool}</span>
          </li>
        ))}
      </ul>

      <a className="integrations__link" href="#integrations">
        Browse all integrations →
      </a>
    </section>
  )
}
