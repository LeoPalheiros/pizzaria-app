export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div role="group" aria-label="Filtrar por categoria" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
      {categories.map((c) => (
        <button
          key={c.id}
          type="button"
          aria-pressed={active === c.id}
          onClick={() => onChange(c.id)}
          className={`flex-none rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
            active === c.id
              ? 'border-ouro bg-ouro text-carvao-950'
              : 'border-linha text-osso hover:border-ouro hover:text-ouro'
          }`}
        >
          {c.label}
        </button>
      ))}
    </div>
  )
}
