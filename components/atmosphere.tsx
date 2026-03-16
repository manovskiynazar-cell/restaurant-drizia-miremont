import Image from "next/image"
import { Sun, TreeDeciduous, Users } from "lucide-react"

const features = [
  {
    icon: Sun,
    title: "Terrasse Estivale",
    description: "Profitez du soleil genevois sur notre spacieuse terrasse extérieure, parfaite pour de longs déjeuners et des soirées mémorables."
  },
  {
    icon: TreeDeciduous,
    title: "Calme et Sérénité",
    description: "Échappez à l'agitation de la ville dans notre cadre tranquille près des courts de tennis, où nature et détente s'entremêlent."
  },
  {
    icon: Users,
    title: "Lieu de Rencontres",
    description: "Un endroit où les inconnus deviennent des amis et où les habitués se sentent en famille. Chaque visite est un retour chaleureux."
  }
]

export function Atmosphere() {
  return (
    <section id="atmosphere" className="py-24 px-4 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4 font-sans font-medium">
            Le Cadre
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mb-6 text-balance">
            Une Atmosphère d&apos;Élégance Naturelle
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Notre terrasse est bien plus qu&apos;un espace de restauration — c&apos;est une invitation 
            à ralentir, à respirer profondément et à savourer les plaisirs du moment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="/images/terrace.jpg"
              alt="Notre belle terrasse avec sièges confortables"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-8">
            {features.map((feature) => (
              <div key={feature.title} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
