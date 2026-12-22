import { Input } from "@/components/ui/input"
import { Search } from 'lucide-react';

export function SearchBar({
    value, onChange, placeholder = 'Buscar'
}) {
    return (
        <div className="relative w-full sm:max-w-sm">
            <label htmlFor="catalog-search" className="sr-only">
                Buscar produtos
            </label>
            <div className="flex">
                <Search className="text-slate-400 w-4 absolute left-1 top-1" />
                <Input id="catalog-search" type="search"
                value={value} onChange={(event) => onChange(event.target.value)}
                onKeyDown={(event) => {
                    if (event.key === 'Escape') onChange('')
                }}
                placeholder={placeholder}
                className="w-full rounded-xl border border-slate-300 bg-white
                y-2.5 pl-4 pr-10 text-sm text-slate-900 placeholder:text-slate-400
                focus:border-[#F7A93B] focus:outline-none focus:fing-2
                focus:ring-[#F7A93B]/30 mb-4 pl-6"
                />
            </div>

            {value && (
                <button type="button" onClick={() => onChange('')}
                    aria-label="Limpar busca"
                    className="absolute right-2.5 top-1/2
                    -translate-y-4 cursor-pointer rounded-md
                    px-1.5 py-0.5 text-xs font-medium text-slate-500
                    hover:bg-slate-100 hover:text-slate-800">
                    ✕
                </button>
            )}
        </div>
    )
}