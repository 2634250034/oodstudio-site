import './Hero.css'

/* Decorative widths taken from the "Shot / Row * label" nodes */
const ROWS = [180, 240, 156, 212, 168, 196]
const SIDEBAR_ITEMS = [176, 140, 160, 132]

export default function Hero() {
  return (
    <section className="hero" id="top">
      <span className="hero__pill">New · Automations 2.0 is live</span>

      <h1 className="hero__title">
        A purpose-built system
        <br className="hero__break" />
        for building products
      </h1>

      <p className="hero__sub">
        Oodstudio brings issues, projects, and roadmaps into one fast,
        <br className="hero__break" />
        keyboard-first workspace so your team ships faster.
      </p>

      <div className="hero__actions">
        <a className="btn btn--primary" href="#signup">
          Start for free
        </a>
        <a className="btn btn--secondary" href="#demo">
          Book a demo
        </a>
      </div>

      <ProductWindow />
    </section>
  )
}

/** 02 / Product shot — 1080 × 540 window mock. Purely decorative (aria-hidden). */
function ProductWindow() {
  return (
    <div className="shot" aria-hidden="true">
      <div className="shot__window">
        <aside className="shot__sidebar">
          <span className="shot__mark" />
          <div className="shot__sidebarItems">
            {SIDEBAR_ITEMS.map((width, index) => (
              <span key={index} className="shot__sidebarItem" style={{ width }} />
            ))}
          </div>
        </aside>

        <div className="shot__main">
          <div className="shot__head">
            <div className="shot__headText">
              <span className="shot__title" />
              <span className="shot__subtitle" />
            </div>
            <span className="shot__chip" />
          </div>

          <div className="shot__rows">
            {ROWS.map((width, index) => (
              <div
                key={index}
                className={`shot__row${index === 0 ? ' shot__row--active' : ''}`}
              >
                <span className="shot__label" style={{ width }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
