import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Cover from './pages/Cover'
import About from './pages/About'
import Work from './pages/Work'
import Project from './pages/Project'

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Routes>
      <Route path="/" element={<Cover />} />
      <Route path="/about" element={<About />} />
      <Route path="/work" element={<Work />} />
      <Route path="/project/:slug" element={<Project />} />
      <Route path="*" element={<Cover />} />
    </Routes>
  )
}
