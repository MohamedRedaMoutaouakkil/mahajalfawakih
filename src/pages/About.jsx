import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionLabel from '../components/SectionLabel'
import SectionTitle from '../components/SectionTitle'

export default function About() {
  const navigate = useNavigate()

  return (
    <div>
      <section className="flex h-[280px] items-center justify-center border-b border-[rgba(201,146,42,0.15)] bg-surface pt-16 text-center">
        <div>
          <SectionLabel text="Notre histoire" />
          <SectionTitle text="Mahaj Alfawakih" />
        </div>
      </section>

      <section className="bg-black py-20">
        <div className="mx-auto grid max-w-[1100px] gap-12 px-5 md:grid-cols-2 md:px-8">
          <motion.p
            className="max-w-[380px] font-display text-[28px] italic leading-snug text-gold"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            Un moment de plaisir, sans culpabilité.
          </motion.p>
          <motion.p
            className="text-[15px] leading-[1.9] text-muted"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.08 }}
          >
            Mahaj Alfawakih est né d&apos;une passion simple : offrir une expérience culinaire
            chaleureuse et accessible à Sala Al Jadida. Notre menu varié — pizzas, tacos,
            sandwichs, salades — est pensé pour satisfaire toutes les envies, à chaque moment de la
            journée. Depuis notre ouverture, nous accueillons nos clients comme des amis, avec un
            service attentionné et des produits préparés avec soin.
          </motion.p>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto grid max-w-[1100px] gap-10 px-5 md:grid-cols-3 md:px-8">
          {[
            {
              n: '01',
              title: 'Qualité',
              body: 'Des ingrédients frais sélectionnés chaque jour',
            },
            {
              n: '02',
              title: 'Convivialité',
              body: 'Un accueil chaleureux à chaque visite',
            },
            {
              n: '03',
              title: 'Accessibilité',
              body: 'Des prix justes pour toute la famille',
            },
          ].map((v) => (
            <motion.div
              key={v.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="font-display text-[48px] leading-none text-[rgba(201,146,42,0.2)]">
                {v.n}
              </p>
              <h3 className="mt-4 text-[15px] font-normal uppercase tracking-[0.12em] text-cream">
                {v.title}
              </h3>
              <p className="mt-2 text-[13px] text-muted">{v.body}</p>
            </motion.div>
          ))}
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
            <p className="font-display text-[36px] leading-tight text-cream">Prêt à commander ?</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/menu')}
                className="cursor-pointer border-none bg-cream px-8 py-3.5 font-sans text-[13px] font-medium uppercase tracking-[0.12em] text-deep transition-colors duration-200 hover:bg-gold hover:text-cream"
                style={{ borderRadius: '2px', padding: '14px 32px' }}
              >
                Voir le menu
              </button>
              <button
                type="button"
                onClick={() => navigate('/commande')}
                className="cursor-pointer border border-[rgba(250,243,224,0.4)] bg-transparent px-8 py-3.5 font-sans text-[13px] font-medium uppercase tracking-[0.12em] text-cream transition-colors duration-200 hover:border-cream"
                style={{ borderRadius: '2px', padding: '14px 32px' }}
              >
                Commander maintenant
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
