export function SearchBar({
    value, onChange, placeholder = 'Buscar bolsa por nome ou descrição...'
}) {
    return (
        <div className="relative w-full sm:max-w-sm">
            <label htmlFor="catalog-search" className="sr-only">
                Buscar produtos
            </label>

            <input id="catalog-search" type="search"
            value={value} onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => {
                if (event.key === 'Escape') onChange('')
            }}
            placeholder={placeholder}
            className="w-full rounded-xl border border-slate-300 bg-white ý-2.5 pl-4 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#F7A93B] focus:outline-none focus:fing-2 focus:ring-[#F7A93B]/30"
            />

            {value && (
                <button type="button" onClick={() => onChange('')}
                    aria-label="Limpar busca"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-md px-1.5 py-0.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800">
                    ✕
                </button>
            )}
        </div>
    )
}