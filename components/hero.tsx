import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-terrace.jpg"
          alt="Terrasse du Restaurant Drizia Miremont au coucher du soleil"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-secondary/90 text-sm uppercase tracking-[0.3em] mb-4 font-sans">
          Genève, Suisse
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium text-card mb-6 leading-tight text-balance">
          Restaurant Drizia Miremont
        </h1>
        <p className="text-lg sm:text-xl text-card/90 mb-8 max-w-2xl mx-auto font-sans leading-relaxed text-balance">
          Un refuge élégant en terrasse où une hospitalité chaleureuse rencontre une cuisine raffinée. 
          Niché au bord des courts de tennis de Genève, nous vous invitons à flâner, savourer et vous sentir chez vous.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-card text-foreground hover:bg-card/90 font-sans px-8"
          >
            <Link href="#contact">Réserver une Table</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-card text-card hover:bg-card/10 font-sans px-8"
          >
            <Link href="#cuisine">Découvrir la Carte</Link>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-card/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-card/70 rounded-full" />
        </div>
      </div>
    </section>
  )
}
