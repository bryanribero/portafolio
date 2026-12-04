import { profile } from './data/profile.js'
import IntroSection from './components/IntroSection.jsx'
import AboutSection from './components/AboutSection.jsx'
import SkillsSection from './components/SkillsSection.jsx'
import ProjectsSection from './components/ProjectsSection.jsx'
import CertificationsSection from './components/CertificationsSection.jsx'
import ContactSection from './components/ContactSection.jsx'
import ProfileCard from './components/ProfileCard.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import './App.css'

function App() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
        <section id="presentacion" className="intro-layout">
          <IntroSection profile={profile} />
          <ProfileCard profile={profile} />
        </section>
        <AboutSection profile={profile} />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <SiteFooter name={profile.name} />
    </div>
  )
}

export default App
