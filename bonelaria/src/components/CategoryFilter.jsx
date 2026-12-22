export function CategoryFilter({ 
    categories, selectedCategory, onSelectCategory, countsByCategory = {}
}) {
    return (
        <div ro="group" aria-label="Filtrar produtos por categoria"
        className="flex flex-wrap gap-2">
            {categories.map((category, index) => {
                const categoryId = category?.id ?? category ?? index
                const label = category?.label ?? String(category)
                const isActive = selectedCategory === category.id;
                const count = countsByCategory[category.id]
                const showCount = categoryId !== 'all' && typeof count === 'number'

                return (
                    <button key={categoryId} type="button" aria-pressed={isActive}
                        onClick={() => onSelectCategory(categoryId)}
                        className={`cursor-pointer rounded-full px-4 py-2 text-sm transition-colors ${
                            isActive
                                ? 'bg-[#F7A93B] text-[#121417] font-bold'
                                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        }`}>
                        <span>{label}</span>
                        {showCount && (
                            <span className={`ml-1.5 text-xs ${
                                isActive ? 'text-[#121417]/80' : 'text-slate-500'}`}>
                                ({count})
                            </span>
                        )}
                    </button>
                )
            })}
        </div>
    )
}