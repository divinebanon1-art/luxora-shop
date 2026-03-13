type QuantitySelectorProps = {
  value: number
  onChange: (value: number) => void
}

export const QuantitySelector = ({ value, onChange }: QuantitySelectorProps) => (
  <div className="inline-flex items-center rounded-full border border-black/10 bg-white">
    <button
      className="px-4 py-3 text-lg"
      onClick={() => onChange(Math.max(1, value - 1))}
      type="button"
    >
      -
    </button>
    <span className="min-w-10 text-center text-sm font-medium">{value}</span>
    <button className="px-4 py-3 text-lg" onClick={() => onChange(value + 1)} type="button">
      +
    </button>
  </div>
)
