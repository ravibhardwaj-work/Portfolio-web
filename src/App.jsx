// React Router chooses a page from the browser address.
import { BrowserRouter, Routes, Route, useLocation } from 'react-router'
import { useEffect } from 'react'
import { Navigation, Footer, Action } from './components/Layout'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Project from './pages/Project'
import Resume from './pages/Resume'
import Certificates from './pages/Certificates'
import Timer from './components/Timer'
import Palette from './components/Palette'

// Keep the original interactive examples separate from finance research.
function Demos() {
  return (
    <section className="wrap demos">
      <h1>
        React <em>demos</em>
      </h1>
      <Timer />
      <Palette />
    </section>
  )
}

// Reset the reading position on navigation, including links to specific sections.
function Site() {
  const { pathname, hash, key } = useLocation()

  // Wait until the destination has rendered before finding its heading.
  useEffect(() => {
    const target = document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
    document.title =
      document.querySelector('h1')?.innerText + ' | Finance & Analytics'
  }, [pathname, hash, key])

  // Only the middle of the page changes between routes.
  return (
    <>
      <Navigation />
      <main className={pathname === '/' ? 'home' : 'page'}>
        {/* The colon captures the project slug from the address. */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/demos" element={<Demos />} />
          <Route
            path="*"
            element={
              <div className="wrap">
                <h1>Page not found</h1>
                <Action to="/">Home</Action>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

// Provide browser history to every link in the site.
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Site />
    </BrowserRouter>
  )
}
