import './LogoWall.css'

const LOGOS = ['Vercel', 'Ramp', 'Raycast', 'Cash App', 'Retool', 'Scale']

export default function LogoWall() {
  return (
    <section className="logos" aria-label="Customers">
      <p className="logos__label">Trusted by product teams at fast-growing companies</p>
      <ul className="logos__row">
        {LOGOS.map((name) => (
          <li key={name} className="logos__item">
            {name}
          </li>
        ))}
      </ul>
    </section>
  )
}
