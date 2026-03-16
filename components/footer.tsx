import Link from "next/link"
import { Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <Link href="/" className="font-serif text-2xl font-semibold text-primary-foreground tracking-wide">
              Drizia Miremont
            </Link>
            <p className="text-primary-foreground/70 mt-2 text-sm">
              Restaurant en terrasse au cœur de Genève
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 text-primary-foreground" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5 text-primary-foreground" />
            </a>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
            <p>&copy; {new Date().getFullYear()} Restaurant Drizia Miremont. Tous droits réservés.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-primary-foreground transition-colors">
                Politique de Confidentialité
              </Link>
              <Link href="#" className="hover:text-primary-foreground transition-colors">
                Conditions Générales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
