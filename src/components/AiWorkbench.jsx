import './AiWorkbench.css'

const BULLETS = [
  'Auto-triage incoming issues',
  'Weekly progress summaries',
  'Draft specs from a single prompt',
]

/* Decorative chat skeleton: label width + line widths + card height */
const MESSAGES = [
  { height: 120, label: 180, lines: [520, 460, 320] },
  { height: 100, label: 140, lines: [480, 380] },
]

export default function AiWorkbench() {
  return (
    <section className="ai" id="ai">
      <div className="ai__copy">
        <p className="ai__eyebrow">AI WORKBENCH</p>
        <h2 className="ai__title">Let AI handle the busywork</h2>
        <p className="ai__body">
          Oodstudio&apos;s AI reads every issue, comment,
          <br />
          and doc to draft updates before you ask.
        </p>

        <ul className="ai__list">
          {BULLETS.map((item) => (
            <li key={item} className="ai__item">
              <span className="ai__bullet" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        <a className="ai__link" href="#ai">
          Explore AI →
        </a>
      </div>

      <div className="ai__panel" aria-hidden="true">
        <div className="ai__prompt">
          <span className="ai__placeholder" />
          <span className="ai__send" />
        </div>

        {MESSAGES.map((message, index) => (
          <div
            key={index}
            className="ai__msg"
            style={{ height: message.height }}
          >
            <span className="ai__msgLabel" style={{ width: message.label }} />
            <div className="ai__lines">
              {message.lines.map((width, lineIndex) => (
                <span key={lineIndex} className="ai__line" style={{ width }} />
              ))}
            </div>
          </div>
        ))}

        <div className="ai__chips">
          <span className="ai__chip" />
          <span className="ai__chip" />
          <span className="ai__chip" />
        </div>

        <div className="ai__footer">
          <span className="ai__footerLabel" />
          <span className="ai__footerChip" />
        </div>
      </div>
    </section>
  )
}
