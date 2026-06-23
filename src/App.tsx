
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Lenis from 'lenis'

import Toaster from './components/ui/Toaster'
import ScrollToTop from './components/ScrollToTop'
import Navbar from './components/sections/Navbar'
import Footer from './components/sections/Footer'

import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicePage from './pages/ServicePage'
import ProductsPage from './pages/ProductsPage'
import ContactPage from './pages/ContactPage'

import { LenisContext } from './lib/lenis'

const App = () => {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    const instance = new Lenis({
      duration: 2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      touchMultiplier: 2,
    })

    setLenis(instance)

    function raf(time: number) {
      instance.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <BrowserRouter>
      <LenisContext value={lenis}>
      <div className="min-h-screen bg-background font-sans text-foreground">
        <ScrollToTop />
        <Toaster />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/service" element={<ServicePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </LenisContext>
    </BrowserRouter>
  )
}

export default App
