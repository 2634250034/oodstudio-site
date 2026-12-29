import './BentoAutomations.css'

/* Decorative widths from the Figma nodes of card A ("Card A / Rule * label / sub") */
const RULES = [
  { label: 210, sub: 160 },
  { label: 268, sub: 200 },
  { label: 176, sub: 140 },
  { label: 232, sub: 180 },
]

const TOGGLES = [
  { label: 180, on: true },
  { label: 220, on: false },
  { label: 150, on: false },
]

const APPROVALS = [
  { bar: 200, done: true },
  { bar: 176, done: true },
  { bar: 220, done: false },
]

export default function BentoAutomations() {
  return (
    <section className="bento" id="automations">
      <header className="bento__head">
        <h2 className="section-title">Built-in review and automations</h2>
        <p className="section-sub">
          Triage rules, approvals, and SLA tracking that run without a human.
        </p>
      </header>

      <div className="bento__cards">
        {/* Card A — Triage rules */}
        <article className="bcard bcard--a">
          <h3 className="bcard__title">Triage rules</h3>
          <p className="bcard__sub">Assign, label, and escalate automatically.</p>

          <div className="rules" aria-hidden="true">
            {RULES.map((rule, index) => (
              <div key={index} className="rule">
                <span className="rule__text">
                  <span className="rule__label" style={{ width: rule.label }} />
                  <span className="rule__sub" style={{ width: rule.sub }} />
                </span>
                <span className="rule__chip" />
              </div>
            ))}
          </div>
        </article>

        {/* Card B — Automations */}
        <article className="bcard bcard--b">
          <h3 className="bcard__title">Automations</h3>

          <div className="toggles" aria-hidden="true">
            {TOGGLES.map((toggle, index) => (
              <div key={index} className="toggleRow">
                <span className="toggleRow__label" style={{ width: toggle.label }} />
                <span className={`toggle${toggle.on ? ' toggle--on' : ''}`} />
              </div>
            ))}
          </div>
        </article>

        {/* Card C — Review & approvals */}
        <article className="bcard bcard--c">
          <h3 className="bcard__title">Review &amp; approvals</h3>

          <div className="approvals" aria-hidden="true">
            {APPROVALS.map((row, index) => (
              <div key={index} className="approvalRow">
                <span
                  className={`approvalRow__check${
                    row.done ? '' : ' approvalRow__check--muted'
                  }`}
                />
                <span className="approvalRow__bar" style={{ width: row.bar }} />
                <span className="approvalRow__chip" />
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}
