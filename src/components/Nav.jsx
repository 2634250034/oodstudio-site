import LogoMark from './LogoMark.jsx'
import './Nav.css'

const LINKS = ['Product', 'Resources', 'Customers', 'Pricing', 'Now', 'Contact']

export default function Nav() {
  return (
    <header className="nav">
      <a className="nav__brand" href="#top">
        <LogoMark size={20} />
        <span className="nav__wordmark">Oodstudio</span>
      </a>

      <nav className="nav__links" aria-label="Primary">
        {LINKS.map((label) => (
          <a key={label} className="nav__link" href={`#${label.toLowerCase()}`}>
            {label}
          </a>
        ))}
      </nav>

      <div className="nav__actions">
        <a className="nav__login" href="#login">
          Log in
        </a>
        <a className="nav__cta" href="#signup">
          Sign up
        </a>
      </div>
    </header>
  )
}
