import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Experience from '../sections/Experience'
import Credits from '../sections/Credits'
import Contact from '../sections/Contact'
import SceneSlate from '../components/SceneSlate'
import HUD from '../components/HUD'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <SceneSlate scene="03" title="Selected Work" />
      <Projects />
      <Experience />
      <Credits />
      <Contact />
      {/* Last, so its scroll triggers see every pin above */}
      <HUD />
    </main>
  )
}
