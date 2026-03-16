import { MapPin, Phone, Clock, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactInfo = [
  {
    icon: MapPin,
    label: "Adresse",
    value: "Tennis Club de Miremont, Genève, Suisse"
  },
  {
    icon: Phone,
    label: "Réservations",
    value: "+41 22 XXX XX XX"
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@drizia-miremont.ch"
  },
  {
    icon: Clock,
    label: "Horaires",
    value: "Mar–Dim : 11h30 – 22h00"
  }
]

export function Contact() {
  return (
    <section id="contact" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4 font-sans font-medium">
              Nous Trouver
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mb-6 leading-tight text-balance">
              Votre Table Vous Attend
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Que vous célébriez une occasion spéciale ou que vous cherchiez simplement un 
              bon repas en bonne compagnie, nous serions honorés de vous accueillir. Venez 
              découvrir pourquoi tant de gens ont fait de Drizia Miremont leur maison loin de chez eux.
            </p>

            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                    <info.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                    <p className="text-foreground font-medium">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-secondary rounded-lg p-8 lg:p-12">
            <h3 className="font-serif text-2xl font-medium text-foreground mb-6">
              Faire une Réservation
            </h3>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Nom
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 text-foreground"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 text-foreground"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-foreground mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 text-foreground"
                  />
                </div>
                <div>
                  <label htmlFor="guests" className="block text-sm font-medium text-foreground mb-2">
                    Convives
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 text-foreground"
                  >
                    <option value="2">2 personnes</option>
                    <option value="3">3 personnes</option>
                    <option value="4">4 personnes</option>
                    <option value="5">5 personnes</option>
                    <option value="6">6+ personnes</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Demandes Spéciales
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 text-foreground resize-none"
                  placeholder="Régimes alimentaires ou occasions spéciales ?"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Demander une Réservation
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
