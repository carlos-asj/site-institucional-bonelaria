import { CardProd } from "../components/CardProd";

const products = [
    {
        id: 1,
        name: 'Bolsa Verão',
        price: 69.9,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop',
    },
    {
        id: 2,
        name: 'Bolsa Festa',
        price: 69.9,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop',
    },
    {
        id: 3,
        name: 'Bolsa Praiana',
        price: 69.9,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop',
    },
    {
        id: 4,
        name: 'Bolsa Pequena',
        price: 69.9,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop',
    },
    {
        id: 5,
        name: 'Bolsa Pequena',
        price: 69.9,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop',
    },
    {
        id: 6,
        name: 'Bolsa Pequena',
        price: 69.9,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop',
    },
    {
        id: 7,
        name: 'Bolsa Pequena',
        price: 69.9,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop',
    },
    {
        id: 8,
        name: 'Bolsa Pequena',
        price: 69.9,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop',
    },
]

export function Prods() {
    function handleAddToCart(prod) {
        console.log('Produto adicionado:', prod.name, prod.price)
    }
    return (
        <div className="mx-auto max-w-5xl px-2">
            <h1 className="font-bold mb-4 text-xl">
                PRODUTOS
            </h1>
            <div className="grid grid-cols-2 gap-4">
                {products.map((prod) => (
                    <CardProd 
                        key={prod.id}
                        image={prod.image}
                        name={prod.name}
                        price={prod.price}
                        onAdd={handleAddToCart}
                    />
                ))}
            </div>
        </div>
    )
}

export default Prods;