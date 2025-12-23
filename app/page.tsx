import Hero from './components/Hero'
import Services from './components/Services'
import Products from './components/Products'
import About from './components/About'
import Contact from './components/Contact'
import Machinery from './components/Machinery'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Products />
      <Machinery />
      <Contact />
    </main>
  )
}