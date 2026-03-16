import Image from "next/image"

const dishes = [
  {
    name: "Tartare de Bœuf",
    description: "Bœuf de première qualité coupé à la main avec accompagnements classiques, préparé à votre table"
  },
  {
    name: "Tartare de Saumon",
    description: "Saumon frais de l'Atlantique aux agrumes, câpres et fines herbes"
  },
  {
    name: "Bœuf Bourguignon",
    description: "Bœuf braisé lentement au vin rouge avec petits oignons et champignons"
  },
  {
    name: "Salades du Jardin",
    description: "Verdures de saison provenant des fermes suisses locales"
  },
  {
    name: "Frites Maison",
    description: "Dorées et croustillantes, servies avec notre aïoli maison"
  },
  {
    name: "Tarte au Citron Meringuée",
    description: "Une fin céleste avec crème de citron acidulée et meringue torchée"
  }
]

export function Cuisine() {
  return (
    <section id="cuisine" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-32">
            <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4 font-sans font-medium">
              Notre Cuisine
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mb-6 leading-tight text-balance">
              Fraîche, Authentique, Inoubliable
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Notre cuisine célèbre la simplicité et la qualité. Chaque plat est élaboré avec 
              les meilleurs ingrédients de saison, respectant la tradition tout en ravissant 
              les palais modernes. De nos tartares signature à nos desserts bien-aimés, chaque 
              assiette raconte une histoire de soin et de savoir-faire.
            </p>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="/images/cuisine.jpg"
                alt="Tartare de bœuf joliment présenté"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground uppercase tracking-widest mb-6 font-sans">
              Nos Spécialités
            </p>
            {dishes.map((dish, index) => (
              <div
                key={dish.name}
                className="group py-6 border-b border-border last:border-b-0"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="text-accent/40 font-mono text-sm">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-foreground group-hover:text-accent transition-colors">
                      {dish.name}
                    </h3>
                  </div>
                </div>
                <p className="text-muted-foreground mt-2 ml-10 leading-relaxed">
                  {dish.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
