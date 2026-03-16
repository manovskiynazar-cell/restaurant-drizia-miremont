import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Le genre d'endroit où le temps semble s'arrêter. Nous sommes venus pour déjeuner et sommes restés jusqu'au soir, simplement parce que nous ne pouvions pas nous résoudre à partir.",
    author: "Un Habitué"
  },
  {
    quote: "Le tartare de bœuf est exceptionnel, mais c'est la chaleur du personnel qui distingue vraiment cet endroit. Ils se souviennent de moi à chaque fois.",
    author: "Amateur de Gastronomie Local"
  },
  {
    quote: "Un joyau caché près des courts de tennis. La terrasse est magique en été — détendue, élégante et absolument charmante.",
    author: "Visiteur de Genève"
  }
]

export function Testimonials() {
  return (
    <section className="py-24 px-4 bg-primary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4 font-sans font-medium">
            Témoignages
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-primary-foreground mb-6 text-balance">
            Ce Que Disent Nos Invités
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-8 relative"
            >
              <Quote className="w-8 h-8 text-accent/30 mb-4" />
              <blockquote className="font-serif text-lg text-foreground leading-relaxed mb-6 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <cite className="text-muted-foreground text-sm not-italic">
                — {testimonial.author}
              </cite>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
