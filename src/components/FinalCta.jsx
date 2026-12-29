import './FinalCta.css'

export default function FinalCta() {
  return (
    <section className="cta" id="pricing">
      <div className="cta__panel">
        <h2 className="cta__title">Start building with Oodstudio today</h2>
        <p className="cta__sub">Free to start. No credit card required.</p>

        <div className="cta__actions">
          <a className="btn btn--primary" href="#signup">
            Start for free
          </a>
          <a className="btn btn--secondary" href="#contact">
            Talk to sales
          </a>
        </div>
      </div>
    </section>
  )
}
