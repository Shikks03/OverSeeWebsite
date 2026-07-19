import { MotionProvider } from './motion/MotionProvider'
import { PhoneJourneyProvider } from './components/phone/PhoneJourneyContext'
import { BackgroundLayer } from './components/BackgroundLayer'
import { PersistentPhone } from './components/phone/PersistentPhone'
import { Nav } from './sections/Nav'
import { Hero } from './sections/Hero'
import { Problem } from './sections/Problem'
import { Bridge } from './sections/Bridge'
import { Pipeline } from './sections/Pipeline'
import { PrivacyTurn } from './sections/PrivacyTurn'
import { Dashboard } from './sections/Dashboard'
import { DemoWidget } from './sections/DemoWidget'
import { DemoVideo } from './sections/DemoVideo'
import { Results } from './sections/Results'
import { Research } from './sections/Research'
import { Download } from './sections/Download'
import { Team } from './sections/Team'
import { Footer } from './sections/Footer'

export default function App() {
  return (
    <MotionProvider>
      <PhoneJourneyProvider>
        {/* nav frost sentinel — zero-cost scroll detection */}
        <div id="top-sentinel" aria-hidden className="absolute top-0 h-20 w-px" />
        <BackgroundLayer />
        <Nav />
        <main>
          <Hero />
          <Problem />
          <Bridge />
          <Pipeline />
          <PrivacyTurn />
          <Dashboard />
          <DemoWidget />
          <DemoVideo />
          <Results />
          <Research />
          <Download />
          <Team />
        </main>
        <Footer />
        <PersistentPhone />
      </PhoneJourneyProvider>
    </MotionProvider>
  )
}
