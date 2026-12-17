import { CardProd } from "../components/CardProd.jsx";

function Home() {
    const produtos = ["Bolsa de Couro", "Bolsa de Nilon", "Bolsa pequena"]

    return (
        <div>
            <h1 className="font-bold text-3xl">Página inicial</h1>
            <p>Bem-vindo à nossa loja!</p>
            <h1 className="text-3xl text-center mt-5">Produtos</h1>
            <div>
                {/* {produtos.map((produto) => (
                    <CardProd key={produto} />
                ))} */}
            </div>
        </div>
    );
}

export default Home;