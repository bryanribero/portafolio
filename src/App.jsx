import { profile } from './data/profile.js'
import IntroSection from './components/IntroSection.jsx'
import ProfileCard from './components/ProfileCard.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import './App.css'

function App() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main id="presentacion" className="intro-layout">
        <IntroSection profile={profile} />
        <ProfileCard profile={profile} />
      </main>
      <SiteFooter name={profile.name} />
    </div>
  )
}

export default App
