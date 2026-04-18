import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import SectionLabel from '../components/SectionLabel'
import SectionTitle from '../components/SectionTitle'
import GoldDivider from '../components/GoldDivider'

const MENU_GALLERY = Array.from({ length: 13 }, (_, i) => `/menu/menu-${i + 1}.png`)

const TABS = [
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'tacos', label: 'Tacos' },
  { id: 'sandwichs', label: 'Sandwichs' },
  { id: 'salades', label: 'Salades' },
  { id: 'boissons', label: 'Boissons' },
  { id: 'desserts', label: 'Desserts' },
]

// TODO: fill prices for menu items
const MENU_SECTIONS = [
  {
    id: 'pizzas',
    label: 'Pizzas',
    title: 'Pizzas',
    items: [
      { name: 'Pizza Margherita', description: 'sauce tomate, mozzarella, basilic' },
      { name: 'Pizza 4 Saisons', description: 'jambon, champignons, poivrons, olives' },
      { name: 'Pizza Mixte', description: 'viande hachée, poulet, légumes' },
      { name: 'Pizza Crispy Chicken', description: 'poulet croustillant, sauce spéciale' },
      { name: 'Pizza Végétarienne', description: 'légumes grillés, mozzarella' },
    ],
  },
  {
    id: 'tacos',
    label: 'Tacos',
    title: 'Tacos',
    items: [
      { name: 'Tacos Simple', description: 'viande, sauce, fromage fondu' },
      { name: 'Tacos Mixte', description: 'poulet et viande, double sauce' },
      { name: 'Tacos XL', description: 'grande portion, garniture complète' },
      { name: 'Tacos Crispy', description: 'poulet croustillant, sauce maison' },
    ],
  },
  {
    id: 'sandwichs',
    label: 'Sandwichs',
    title: 'Sandwichs',
    items: [
      { name: 'Sandwich Poulet', description: 'poulet grillé, légumes frais, sauce maison' },
      { name: 'Sandwich Kefta', description: 'viande hachée épicée, tomates, oignons' },
      { name: 'Sandwich Mixte', description: 'poulet et kefta, sauce spéciale' },
      { name: 'Sandwich Crispy', description: 'poulet pané croustillant' },
    ],
  },
  {
    id: 'salades',
    label: 'Salades',
    title: 'Salades',
    items: [
      { name: 'Salade Verte', description: 'légumes frais de saison' },
      { name: 'Salade César', description: 'poulet, croûtons, parmesan, sauce césar' },
      { name: 'Salade Marocaine', description: 'tomates, concombres, poivrons, olives' },
    ],
  },
  {
    id: 'boissons',
    label: 'Boissons',
    title: 'Boissons',
    items: [
      { name: "Jus d'Orange Frais", description: '' },
      { name: 'Jus de Pomme Frais', description: '' },
      { name: 'Jus de Mangue Frais', description: '' },
      { name: 'Eau Minérale', description: '' },
      { name: 'Sodas', description: '' },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    title: 'Desserts',
    items: [
      { name: 'Glace Artisanale', description: '' },
      { name: 'Fondant au Chocolat', description: '' },
      { name: 'Crêpe Sucrée', description: '' },
    ],
  },
]

export default function Menu() {
  const [active, setActive] = useState('pizzas')

  const scrollTo = useCallback((id) => {
    setActive(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <div className="pb-36">
      <section
        className="flex h-[280px] items-center justify-center border-b border-[rgba(201,146,42,0.15)] bg-surface pt-16 text-center"
      >
        <div>
          <SectionLabel text="Découvrez" />
          <SectionTitle text="Notre Menu" />
        </div>
      </section>

      <section className="bg-black py-12">
        <div className="mx-auto max-w-[1100px] px-5 md:px-8">
          <motion.div
            className="grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-4"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
          >
            {MENU_GALLERY.map((src, index) => (
              <motion.div
                key={src}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
                }}
                className="overflow-hidden"
              >
                <img
                  src={src}
                  alt={`Aperçu de la carte Mahaj Alfawakih, visuel ${index + 1}`}
                  className="block h-full max-h-[280px] w-full object-cover"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="sticky top-16 z-40 border-b border-[rgba(201,146,42,0.15)] bg-black">
        <div className="mx-auto flex max-w-[1100px] overflow-x-auto hide-scrollbar md:justify-center">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => scrollTo(tab.id)}
              className={`shrink-0 border-b-2 border-transparent px-6 py-5 text-[12px] font-normal uppercase tracking-[0.1em] transition-colors duration-200 ${
                active === tab.id ? 'border-gold text-gold' : 'text-muted hover:text-gold'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {MENU_SECTIONS.map((section, idx) => {
        const bg = idx % 2 === 0 ? 'bg-black' : 'bg-surface'
        const cardBg = idx % 2 === 0 ? 'bg-surface' : 'bg-black'
        return (
          <section key={section.id} id={section.id} className={`scroll-mt-32 py-20 ${bg}`}>
            <div className="mx-auto max-w-[1100px] px-5 md:px-8">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <SectionLabel text={section.label} />
                <SectionTitle text={section.title} />
                <GoldDivider />
              </motion.div>
              <motion.div
                className="mt-10 grid gap-px bg-[rgba(201,146,42,0.1)] md:grid-cols-2 lg:grid-cols-3"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.08 } },
                }}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
              >
                {section.items.map((item) => (
                  <motion.article
                    key={item.name}
                    variants={{
                      hidden: { opacity: 0, y: 16 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
                    }}
                    className={`border-b border-[rgba(201,146,42,0.1)] px-6 py-7 transition-colors duration-200 hover:border-b-gold ${cardBg}`}
                  >
                    <h3 className="text-[15px] font-normal text-cream">{item.name}</h3>
                    {item.description ? (
                      <p className="mt-2 text-[13px] font-light leading-relaxed text-muted">
                        {item.description}
                      </p>
                    ) : null}
                    <p className="mt-4 text-[14px] font-medium text-gold">Sur carte</p>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </section>
        )
      })}

      <div
        className="fixed left-0 right-0 z-40 flex h-14 items-center justify-center gap-6 border-t border-[rgba(201,146,42,0.2)] bg-deep"
        style={{ bottom: '88px' }}
      >
        <button
          type="button"
          onClick={() =>
            window.open(
              'https://drive.google.com/file/d/1TpyPmPWpSiy41XUeC51sAKfXNhuW-X7K/view',
              '_blank',
              'noopener,noreferrer',
            )
          }
          className="border-none bg-transparent text-[12px] font-normal uppercase tracking-[0.1em] text-cream transition-colors hover:text-gold"
        >
          Voir le menu PDF
        </button>
        <span className="h-6 w-px bg-[rgba(201,146,42,0.3)]" aria-hidden />
        <button
          type="button"
          onClick={() =>
            window.open('https://wa.me/212666299260', '_blank', 'noopener,noreferrer')
          }
          className="border-none bg-transparent text-[12px] font-normal uppercase tracking-[0.1em] text-cream transition-colors hover:text-gold"
        >
          Commander via WhatsApp
        </button>
      </div>
    </div>
  )
}
