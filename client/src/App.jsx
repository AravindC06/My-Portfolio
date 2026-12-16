import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { SmoothScroll } from './context/SmoothScroll'
import { ContentProvider, useContentState } from './context/Content'
import { TransitionProvider } from './context/Transition'
import { IntroContext } from './context/Intro'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'
import NotFound from './pages/NotFound'

function Site() {
  const { ready } = useContentState()
  const [introDone, setIntroDone] = useState(false)

  return (
    <IntroContext.Provider value={introDone}>
      <TransitionProvider>
        {!introDone && <Preloader ready={ready} onDone={() => setIntroDone(true)} />}
        {ready && (
          <>
            <Nav />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work/:slug" element={<ProjectPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </>
        )}
        <Cursor />
        <div className="vignette" aria-hidden="true" />
        <div className="flicker" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
      </TransitionProvider>
    </IntroContext.Provider>
  )
}

export default function App() {
  return (
    <SmoothScroll>
      <ContentProvider>
        <Site />
      </ContentProvider>
    </SmoothScroll>
  )
}
