import LogoMark from './LogoMark.jsx'
import './Footer.css'

const COLUMNS = [
  {
    title: 'Product',
    links: ['Features', 'Integrations', 'Pricing', 'Changelog'],
  },
  {
    title: 'Resources',
    links: ['Docs', 'API reference', 'Guides', 'Community'],
  },
  {
    title: 'Company',
    links: ['About', 'Customers', 'Careers', 'Contact'],
  },
  {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'Security', 'Status'],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <div className="footer__brandRow">
            <LogoMark size={24} />
            <span className="footer__wordmark">Oodstudio</span>
          </div>
          <p className="footer__tagline">
            The purpose-built system for modern product teams.
          </p>
        </div>

        <nav className="footer__cols" aria-label="Footer">
          {COLUMNS.map((column) => (
            <div key={column.title} className="fcol">
              <h2 className="fcol__title">{column.title}</h2>
              <ul className="fcol__links">
                {column.links.map((link) => (
                  <li key={link}>
                    <a className="fcol__link" href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="footer__divider" />

      <div className="footer__bottom">
        <p>© 2025 Oodstudio, Inc. All rights reserved.</p>
        <p>Privacy · Terms · Cookies</p>
      </div>
    </footer>
  )
}
