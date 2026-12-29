import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import LogoWall from './components/LogoWall.jsx'
import Foundation from './components/Foundation.jsx'
import AiWorkbench from './components/AiWorkbench.jsx'
import TestimonialsRow1 from './components/TestimonialsRow1.jsx'
import BentoAutomations from './components/BentoAutomations.jsx'
import Integrations from './components/Integrations.jsx'
import TestimonialsStats from './components/TestimonialsStats.jsx'
import FinalCta from './components/FinalCta.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="page">
      <Nav />
      <main>
        <Hero />
        <LogoWall />
        <Foundation />
        <AiWorkbench />
        <TestimonialsRow1 />
        <BentoAutomations />
        <Integrations />
        <TestimonialsStats />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
