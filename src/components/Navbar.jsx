import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

const linkClass = ({ isActive }) =>
  `text-[12px] font-normal uppercase tracking-[0.1em] transition-colors duration-200 ${
    isActive ? 'text-gold' : 'text-muted hover:text-gold'
  }`

const navItems = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/commande', label: 'Commander' },
  { to: '/contact', label: 'Contact' },
  { to: '/about', label: 'À propos' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-[100] h-16 transition-all duration-[350ms] ease-in-out ${
        scrolled
          ? 'border-b border-[rgba(201,146,42,0.2)] bg-deep'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-5 md:px-8">
        <Link
          to="/"
          className="font-display text-[19px] text-cream transition-colors hover:text-gold"
          onClick={() => setOpen(false)}
        >
          Mahaj Alfawakih
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principale">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border-none bg-transparent p-0 md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-px w-5 bg-cream" />
          <span className="block h-px w-5 bg-cream" />
          <span className="block h-px w-5 bg-cream" />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="overlay"
            className="fixed inset-0 top-16 z-[99] flex flex-col items-center justify-center gap-8 bg-deep md:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <button
              type="button"
              className="absolute right-5 top-5 border-none bg-transparent font-sans text-2xl text-cream"
              aria-label="Fermer"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `font-display text-[28px] ${
                    isActive ? 'text-gold' : 'text-cream hover:text-gold'
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
