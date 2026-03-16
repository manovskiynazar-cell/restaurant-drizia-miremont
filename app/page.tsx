import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Atmosphere } from "@/components/atmosphere"
import { Cuisine } from "@/components/cuisine"
import { Experience } from "@/components/experience"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Atmosphere />
      <Cuisine />
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
