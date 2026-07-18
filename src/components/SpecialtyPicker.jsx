import { CATEGORIES } from '../utils/categories'

export default function SpecialtyPicker({ selected, onChange, max = 5 }) {
  function toggle(category) {
    if (selected.includes(category)) {
      onChange(selected.filter((c) => c !== category))
    } else {
      if (selected.length >= max) return
      onChange([...selected, category])
    }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const isActive = selected.includes(category)
          return (
            <button
              key={category}
              type="button"
              onClick={() => toggle(category)}
              className={`text-sm font-medium px-3.5 py-1.5 rounded-full border transition-colors ${
                isActive
                  ? 'bg-burnt text-white border-burnt'
                  : 'bg-white text-charcoal/70 border-charcoal/15 hover:border-charcoal/30'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>
      <p className="text-xs text-charcoal/40 mt-2">
        {selected.length}/{max} selected
      </p>
    </div>
  )
}
