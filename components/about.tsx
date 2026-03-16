export function About() {
  return (
    <section id="about" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4 font-sans font-medium">
              Notre Histoire
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mb-6 leading-tight text-balance">
              Une Tradition Genevoise de Chaleur et d&apos;Excellence
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Niché à côté des paisibles courts de tennis de Miremont, notre restaurant est devenu 
                un lieu de rassemblement privilégié pour ceux qui apprécient les belles choses de la vie, 
                sans prétention.
              </p>
              <p>
                Ce qui a commencé comme un simple café en terrasse s&apos;est transformé en une destination 
                où les habitués reviennent semaine après semaine, accueillis par leur nom, et où les 
                visiteurs découvrent un authentique morceau d&apos;hospitalité genevoise.
              </p>
              <p>
                Ici, le rythme ralentit, les conversations coulent librement, et chaque repas 
                ressemble à une célébration de la belle vie.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] bg-muted rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <span className="font-serif text-7xl sm:text-8xl font-medium text-primary/20">D</span>
                  <p className="text-muted-foreground mt-4 text-sm tracking-widest uppercase">Genève</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/10 rounded-full -z-10" />
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/5 rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
