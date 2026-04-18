export default function SectionTitle({ text }) {
  return (
    <h2
      className="font-display font-semibold leading-[1.15] text-cream"
      style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
    >
      {text}
    </h2>
  )
}
