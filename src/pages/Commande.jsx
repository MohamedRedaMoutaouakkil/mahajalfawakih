import { motion } from 'framer-motion'
import SectionLabel from '../components/SectionLabel'
import SectionTitle from '../components/SectionTitle'
import PrimaryButton from '../components/PrimaryButton'
import OutlineButton from '../components/OutlineButton'

export default function Commande() {
  return (
    <div>
      <section className="flex h-[280px] items-center justify-center border-b border-[rgba(201,146,42,0.15)] bg-surface pt-16 text-center">
        <div>
          <SectionLabel text="Livraison & Commande" />
          <SectionTitle text="Commandez facilement" />
        </div>
      </section>

      <section className="bg-black py-[100px]">
        <div className="mx-auto grid max-w-[900px] gap-10 px-5 md:grid-cols-3 md:gap-0 md:px-8">
          {[
            {
              n: '01',
              title: 'Choisissez vos plats',
              body: 'Consultez notre menu varié',
            },
            {
              n: '02',
              title: 'Contactez-nous',
              body: 'Via WhatsApp ou par téléphone',
            },
            {
              n: '03',
              title: 'Recevez à domicile',
              body: 'Livraison à Sala Al Jadida et environs',
            },
          ].map((step, idx) => (
            <motion.div
              key={step.n}
              className={`relative px-4 text-center md:px-8 ${
                idx < 2 ? 'md:border-r md:border-[rgba(201,146,42,0.2)]' : ''
              }`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <span
                className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 font-display text-[64px] leading-none text-[rgba(201,146,42,0.15)]"
                aria-hidden
              >
                {step.n}
              </span>
              <div className="relative z-[1] pt-10">
                <h3 className="text-[15px] font-normal text-cream">{step.title}</h3>
                <p className="mt-2 text-[13px] text-muted">{step.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto grid max-w-[900px] gap-px px-5 md:grid-cols-2 md:px-8">
          <motion.div
            className="bg-black p-12"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="h-px w-full bg-gold" aria-hidden />
            <div className="mt-8">
              <SectionLabel text="Commande rapide" />
              <h3 className="mt-2 font-display text-[24px] text-cream">Commander sur WhatsApp</h3>
              <p className="mt-3 text-[13px] text-muted">Réponse rapide, service personnalisé</p>
              <div className="mt-8">
                <PrimaryButton
                  label="Ouvrir WhatsApp"
                  onClick={() =>
                    window.open('https://wa.me/212666299260', '_blank', 'noopener,noreferrer')
                  }
                />
              </div>
            </div>
          </motion.div>
          <motion.div
            className="bg-surface p-12"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.08 }}
          >
            <div className="h-px w-full bg-gold" aria-hidden />
            <div className="mt-8">
              <SectionLabel text="Commande par téléphone" />
              <h3 className="mt-2 font-display text-[24px] text-cream">+212 666-299260</h3>
              <p className="mt-3 text-[13px] text-muted">Appelez-nous directement</p>
              <div className="mt-8">
                <PrimaryButton
                  label="Appeler maintenant"
                  onClick={() => {
                    window.location.href = 'tel:+212666299260'
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-black py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="text-[15px] text-muted">Pas encore décidé ?</p>
          <div className="mt-6 flex justify-center">
            <OutlineButton
              label="Consulter le menu PDF"
              onClick={() =>
                window.open(
                  'https://drive.google.com/file/d/1TpyPmPWpSiy41XUeC51sAKfXNhuW-X7K/view',
                  '_blank',
                  'noopener,noreferrer',
                )
              }
            />
          </div>
        </motion.div>
      </section>
    </div>
  )
}
