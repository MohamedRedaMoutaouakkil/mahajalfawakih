import { Link } from 'react-router-dom'
import SectionLabel from './SectionLabel'

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(201,146,42,0.2)] bg-deep">
      <div className="mx-auto max-w-[1100px] px-5 pb-8 pt-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-[20px] text-cream">Mahaj Alfawakih</p>
            <p className="mt-2 text-[13px] text-muted">
              Partagez avec nous un moment de plaisir sans culpabilité.
            </p>
          </div>
          <div>
            <SectionLabel text="Navigation" />
            <nav className="mt-2 flex flex-col gap-2" aria-label="Pied de page">
              <Link className="text-[13px] text-muted transition-colors hover:text-gold" to="/">
                Accueil
              </Link>
              <Link className="text-[13px] text-muted transition-colors hover:text-gold" to="/menu">
                Menu
              </Link>
              <Link
                className="text-[13px] text-muted transition-colors hover:text-gold"
                to="/commande"
              >
                Commander
              </Link>
              <Link className="text-[13px] text-muted transition-colors hover:text-gold" to="/contact">
                Contact
              </Link>
              <Link className="text-[13px] text-muted transition-colors hover:text-gold" to="/about">
                À propos
              </Link>
            </nav>
          </div>
          <div>
            <SectionLabel text="Contact" />
            <p className="mt-2 text-[13px] text-muted">
              Résidence Belle Vue, 17 Avenue Wahda, Sala Al Jadida, Salé
            </p>
            <p className="mt-3">
              <a
                href="tel:+212666299260"
                className="text-[13px] text-cream transition-colors hover:text-gold"
              >
                +212 666-299260
              </a>
            </p>
            <p className="mt-2">
              <a
                href="https://www.instagram.com/mahajalfawakih/"
                target="_blank"
                rel="noreferrer"
                className="text-[13px] text-cream transition-colors hover:text-gold"
              >
                @mahajalfawakih
              </a>
            </p>
          </div>
        </div>
        <div className="mt-12 border-t border-[rgba(201,146,42,0.15)] pt-6 text-center text-[12px] text-muted">
          © 2026 Mahaj Alfawakih — Tous droits réservés
        </div>
      </div>
    </footer>
  )
}
