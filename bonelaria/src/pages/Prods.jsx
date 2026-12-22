import { useMemo, useState } from 'react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { CategoryFilter } from '../components/CategoryFilter';
import { SearchBar } from '../components/SearchBar';
import { CardProd } from "../components/CardProd";

export function Prods() {
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [search, setSearch] = useState('');

    const countsByCategory = useMemo(() => {
        const counts = { all: products.length }
        for (const item of products) {
            counts[item.category] = (counts[item.category] || 0) + 1
        }
        return counts
    }, [])

    const filteredProducts = useMemo(() => {
        const term = search.trim().toLowerCase()

        return products.filter((product) => {
            const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory

            const matchesSearch = !term || product.name.toLowerCase().includes(term) ||
            product.shortDescription.toLowerCase().includes(term)

            return matchesCategory && matchesSearch
        })
    }, [selectedCategory, search])

    return (
        <div className="mx-auto max-w-5xl px-2">
            <h1 className="font-bold mb-4 text-xl">
                PRODUTOS
            </h1>
            <div>
                <div className="mb-4">
                    <CategoryFilter
                        categories={categories}
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                        countsByCategory={countsByCategory}
                    />
                </div>
                <SearchBar value={search} onChange={setSearch} />
            </div>

            <div className="grid grid-cols-2 gap-4">
                {filteredProducts.map((prod) => (
                    <CardProd 
                        key={prod.id}
                        image={prod.images[0]}
                        name={prod.name}
                        price={prod.price}
                    />
                ))}
            </div>
        </div>
    )
}

export default Prods;