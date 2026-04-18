import { motion } from 'framer-motion'
import SectionLabel from '../components/SectionLabel'
import SectionTitle from '../components/SectionTitle'
import OutlineButton from '../components/OutlineButton'

export default function Contact() {
  return (
    <div>
      <section className="flex h-[280px] items-center justify-center border-b border-[rgba(201,146,42,0.15)] bg-surface pt-16 text-center">
        <div>
          <SectionLabel text="Nous trouver" />
          <SectionTitle text="Contact & Localisation" />
        </div>
      </section>

      <section className="bg-black py-16">
        <div className="mx-auto grid max-w-[1100px] gap-12 px-5 md:grid-cols-2 md:px-8">
          <div>
            {[
              {
                label: 'Adresse',
                title: 'Résidence Belle Vue, 17 Avenue Wahda, Sala Al Jadida, Salé',
                btn: 'Voir sur Google Maps',
                onClick: () =>
                  window.open('https://bit.ly/3NADMSL', '_blank', 'noopener,noreferrer'),
              },
              {
                label: 'Téléphone',
                title: '+212 666-299260',
                btn: 'Appeler',
                onClick: () => {
                  window.location.href = 'tel:+212666299260'
                },
              },
              {
                label: 'WhatsApp',
                title: 'Écrivez-nous directement',
                btn: 'Ouvrir WhatsApp',
                onClick: () =>
                  window.open('https://wa.me/212666299260', '_blank', 'noopener,noreferrer'),
              },
              {
                label: 'Instagram',
                title: '@mahajalfawakih',
                btn: 'Voir notre Instagram',
                onClick: () =>
                  window.open(
                    'https://www.instagram.com/mahajalfawakih/',
                    '_blank',
                    'noopener,noreferrer',
                  ),
              },
            ].map((block) => (
              <motion.div
                key={block.label}
                className="border-t border-[rgba(201,146,42,0.35)] py-7"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <SectionLabel text={block.label} />
                <p className="mt-2 text-[15px] text-cream">{block.title}</p>
                <div className="mt-5">
                  <OutlineButton label={block.btn} onClick={block.onClick} />
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div
            className="min-h-[480px] bg-surface"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3308!2d-6.7393179!3d33.9970636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda741add8210d73%3A0x83a94f8140e07238!2sMahaj%20Alfawakih!5e0!3m2!1sfr!2sma!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '480px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mahaj Alfawakih"
            />
          </motion.div>
        </div>
      </section>
    </div>
  )
}
