export default function GoldDivider({ className = '' }) {
  return (
    <div
      className={`my-4 h-px w-12 bg-gold ${className}`}
      style={{ width: '48px', height: '1px' }}
      aria-hidden
    />
  )
}
