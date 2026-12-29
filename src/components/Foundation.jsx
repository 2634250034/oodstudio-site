import './Foundation.css'

const CARDS = [
  {
    title: 'Issues',
    body: 'Track bugs, ideas, and tasks in a\nfast, keyboard-first issue tracker.',
  },
  {
    title: 'Projects',
    body: 'Plan roadmaps and dependencies on\ntimelines that update themselves.',
  },
  {
    title: 'Docs',
    body: 'Write specs and knowledge right next\nto the work they describe.',
  },
]

/* Decorative skeleton bars: [bar A width, bar B width] per data-model node */
const NODES = [
  { label: 'Issues', barA: 200, barB: 152 },
  { label: 'Projects', barA: 188, barB: 140 },
  { label: 'Docs', barA: 168, barB: 120 },
  { label: 'Automations', barA: 172, barB: 132 },
]

export default function Foundation() {
  return (
    <section className="foundation" id="product">
      <header className="foundation__head">
        <h2 className="section-title">Everything your team needs to ship</h2>
        <p className="section-sub">
          Built on one shared data model, so every issue, project, and doc stays in sync.
        </p>
      </header>

      <div className="foundation__cards">
        {CARDS.map((card) => (
          <article key={card.title} className="fcard">
            <span className="fcard__icon" aria-hidden="true">
              <span className="fcard__glyph" />
            </span>
            <h3 className="fcard__title">{card.title}</h3>
            <p className="fcard__body">{card.body}</p>
            <a className="fcard__link" href="#product">
              Learn more →
            </a>
          </article>
        ))}
      </div>

      <div className="model">
        <h3 className="model__title">
          One shared data model — every surface reads from the same graph
        </h3>

        <div className="model__nodes">
          {NODES.map((node) => (
            <div key={node.label} className="mnode">
              <span className="mnode__glyph" aria-hidden="true" />
              <span className="mnode__label">{node.label}</span>
              <span className="mnode__bar mnode__bar--a" style={{ width: node.barA }} aria-hidden="true" />
              <span className="mnode__bar mnode__bar--b" style={{ width: node.barB }} aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
