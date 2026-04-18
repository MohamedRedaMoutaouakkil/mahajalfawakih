import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionLabel from '../components/SectionLabel'
import SectionTitle from '../components/SectionTitle'
import GoldDivider from '../components/GoldDivider'
import PrimaryButton from '../components/PrimaryButton'
import OutlineButton from '../components/OutlineButton'

const heroChild = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

export default function Home() {
  const navigate = useNavigate()
  const nextRef = useRef(null)

  const scrollNext = () => {
    nextRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div>
      <section
        className="relative flex min-h-screen flex-col items-center justify-center px-5 pt-16 text-center"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 30% 50%, rgba(107,30,30,0.25) 0%, transparent 60%), linear-gradient(to bottom, #1A0505 0%, #0A0505 100%)',
        }}
      >
        <div className="relative z-[1] flex max-w-[720px] flex-col items-center">
          <motion.div
            variants={heroChild}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0 }}
          >
            <SectionLabel text="Sala Al Jadida, Salé" />
          </motion.div>
          <motion.h1
            className="font-display font-bold leading-none text-cream"
            style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)' }}
            variants={heroChild}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <span className="block">Mahaj</span>
            <span className="block font-display italic">Alfawakih</span>
          </motion.h1>
          <motion.div
            className="mx-auto h-px w-20 bg-gold"
            variants={heroChild}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.3 }}
            aria-hidden
          />
          <motion.p
            className="mx-auto max-w-[480px] text-center text-base font-light leading-relaxed text-muted"
            variants={heroChild}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            Partagez avec nous un moment de plaisir sans culpabilité
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap justify-center gap-4"
            variants={heroChild}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <PrimaryButton label="Voir le menu" onClick={() => navigate('/menu')} />
            <OutlineButton label="Commander" onClick={() => navigate('/commande')} />
          </motion.div>
        </div>
        <button
          type="button"
          onClick={scrollNext}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 border-none bg-transparent text-muted animate-float-y"
        >
          <span className="text-[11px] font-light tracking-wide">Défiler</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M12 5v14M12 19l-5-5M12 19l5-5"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="square"
            />
          </svg>
        </button>
      </section>

      <section
        ref={nextRef}
        className="border-y border-[rgba(201,146,42,0.15)] bg-surface"
      >
        <div className="mx-auto grid max-w-[1100px] md:grid-cols-3">
          {[
            {
              title: 'Menu Varié',
              label: 'Carte',
              border: 'md:border-r md:border-[rgba(201,146,42,0.15)]',
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M6 3v18M18 3v18M6 8h12M6 16h12" stroke="#C9922A" strokeWidth="1.2" />
                </svg>
              ),
            },
            {
              title: 'Service Rapide',
              label: 'Accueil',
              border: 'md:border-r md:border-[rgba(201,146,42,0.15)]',
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="12" cy="12" r="9" stroke="#C9922A" strokeWidth="1.2" />
                  <path d="M12 7v6l4 2" stroke="#C9922A" strokeWidth="1.2" />
                </svg>
              ),
            },
            {
              title: 'Sala Al Jadida',
              label: 'Adresse',
              border: '',
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M12 21s7-4.35 7-10a7 7 0 10-14 0c0 5.65 7 10 7 10z"
                    stroke="#C9922A"
                    strokeWidth="1.2"
                  />
                  <circle cx="12" cy="11" r="2" stroke="#C9922A" strokeWidth="1.2" />
                </svg>
              ),
            },
          ].map((col) => (
            <motion.div
              key={col.title}
              className={`px-10 py-10 text-center ${col.border}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div className="mx-auto mb-4 flex justify-center">{col.icon}</div>
              <p className="text-[12px] font-normal uppercase tracking-[0.15em] text-muted">
                {col.label}
              </p>
              <p className="mt-2 text-[15px] font-normal text-cream">{col.title}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-black py-[120px]">
        <div className="mx-auto grid max-w-[1100px] items-start gap-12 px-5 md:grid-cols-2 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <SectionLabel text="Notre sélection" />
            <SectionTitle text="Un avant-goût de notre carte" />
            <GoldDivider />
            <p className="mb-8 max-w-[340px] text-[15px] leading-[1.8] text-muted">
              Des pizzas généreuses, des tacos savoureux, des sandwichs préparés avec soin — notre
              menu a de quoi satisfaire toutes les envies.
            </p>
            <PrimaryButton label="Voir le menu complet" onClick={() => navigate('/menu')} />
          </motion.div>
          <motion.div
            className="grid grid-cols-2 gap-px bg-[rgba(201,146,42,0.1)]"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {[
              { name: 'Pizzas', sub: 'Au four' },
              { name: 'Tacos', sub: 'Gourmands' },
              { name: 'Sandwichs', sub: 'Sur place' },
              { name: 'Salades', sub: 'Fraîches' },
            ].map((cell) => (
              <motion.button
                type="button"
                key={cell.name}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
                }}
                onClick={() => navigate('/menu')}
                className="group flex flex-col items-start border-none bg-surface p-8 text-left transition-colors duration-200 hover:bg-[#1D0D0D]"
              >
                <span className="font-display text-[20px] text-cream">{cell.name}</span>
                <span className="mt-1 text-[12px] font-normal uppercase tracking-[0.12em] text-muted">
                  {cell.sub}
                </span>
                <span className="mt-6 block h-px w-8 bg-gold" aria-hidden />
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-surface py-[100px]">
        <div className="mx-auto max-w-[1100px] px-5 text-center md:px-8">
          <motion.div
            className="mx-auto max-w-[640px]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <SectionLabel text="L'expérience" />
            <SectionTitle text="Un endroit pour se retrouver" />
            <GoldDivider className="mx-auto" />
            <p className="text-[16px] leading-[1.9] text-muted">
              Chez Mahaj Alfawakih, chaque repas est une invitation à partager un moment de plaisir.
              Notre équipe vous accueille dans une ambiance chaleureuse, avec un service attentionné
              et un menu pensé pour toutes les envies.
            </p>
          </motion.div>
          <motion.div
            className="mx-auto mt-14 flex max-w-md flex-wrap justify-center gap-12"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          >
            <div className="text-center">
              <p className="font-display text-[40px] text-gold">490+</p>
              <p className="text-[12px] text-muted">Avis clients</p>
            </div>
            <div className="text-center">
              <p className="font-display text-[40px] text-gold">4/5</p>
              <p className="text-[12px] text-muted">Note Google</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-burgundy py-20">
        <div className="mx-auto max-w-[720px] px-5 text-center md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <SectionLabel text="Livraison disponible" />
            <p className="font-display text-[36px] leading-tight text-cream">
              Envie de vous faire livrer ?
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  window.open('https://wa.me/212666299260', '_blank', 'noopener,noreferrer')
                }
                className="cursor-pointer border-none bg-cream px-8 py-3.5 font-sans text-[13px] font-medium uppercase tracking-[0.12em] text-deep transition-colors duration-200 hover:bg-gold hover:text-cream"
                style={{ borderRadius: '2px', padding: '14px 32px' }}
              >
                Commander sur WhatsApp
              </button>
              <button
                type="button"
                onClick={() => {
                  window.location.href = 'tel:+212666299260'
                }}
                className="cursor-pointer border border-[rgba(250,243,224,0.4)] bg-transparent px-8 py-3.5 font-sans text-[13px] font-medium uppercase tracking-[0.12em] text-cream transition-colors duration-200 hover:border-cream"
                style={{ borderRadius: '2px', padding: '14px 32px' }}
              >
                +212 666-299260
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
