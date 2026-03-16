import Image from "next/image"
import { Heart, Sparkles, Clock } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Attention Personnalisée",
    description: "Notre équipe se souvient de votre nom, de votre table préférée et de la façon dont vous aimez votre café."
  },
  {
    icon: Sparkles,
    title: "Soin Authentique",
    description: "Dès votre première visite, vous ressentirez la chaleur qui fait revenir nos habitués encore et encore."
  },
  {
    icon: Clock,
    title: "Prendre Son Temps",
    description: "Pas de précipitation, pas de pression. Restez pour un autre verre, une autre histoire, un autre rire."
  }
]

export function Experience() {
  return (
    <section id="experience" className="py-24 px-4 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[3/4] rounded-lg overflow-hidden lg:order-2">
            <Image
              src="/images/hospitality.jpg"
              alt="Notre personnel attentionné offrant une hospitalité chaleureuse"
              fill
              className="object-cover"
            />
          </div>
          
          <div className="lg:order-1">
            <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4 font-sans font-medium">
              L&apos;Hospitalité
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mb-6 leading-tight text-balance">
              Où Chaque Invité Devient Famille
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              La vraie hospitalité n&apos;est pas seulement une question de service — c&apos;est une 
              question de connexion. Notre équipe est fière de créer une atmosphère où vous vous 
              sentez véritablement bienvenu, que ce soit votre première visite ou votre centième.
            </p>
            
            <div className="space-y-6">
              {values.map((value) => (
                <div key={value.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <value.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-1">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
