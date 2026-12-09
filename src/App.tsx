import Navbar from './components/navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Partners from './sections/Partners'
import Properties from './sections/Properties'
import HowWeWork from './sections/HowWeWork'
import Reviews from './sections/Reviews'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import Admin from './sections/Admin'

function App() {
  // Admin page: shown only at /admin
  if (window.location.pathname === '/admin') {
    return <Admin />
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F5F3] px-4 sm:px-6 lg:px-8">
        <Hero />
        <About />
        <Partners />
        <Properties />
        <HowWeWork />
        <Reviews />
        <Contact />
        <Footer />
      </main>
    </>
  )
}

export default App