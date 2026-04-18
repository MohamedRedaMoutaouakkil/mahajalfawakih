export default function PrimaryButton({ label, onClick, type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="cursor-pointer border-none bg-burgundy px-8 py-3.5 font-sans text-[13px] font-medium uppercase tracking-[0.12em] text-cream transition-colors duration-200 hover:bg-deep"
      style={{ borderRadius: '2px', padding: '14px 32px' }}
    >
      {label}
    </button>
  )
}
