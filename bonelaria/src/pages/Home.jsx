import { CardProd } from "../components/CardProd.jsx";
import { Link } from 'react-router-dom'

function Home() {

    return (
        <div>
            <h1 className="font-bold text-3xl">Página inicial</h1>
            <p>Bem-vindo à nossa loja!</p>
            <h1 className="text-3xl text-center mt-5">Produtos</h1>
            <p>Ir para <Link to="/produtos">Produtos</Link></p>
        </div>
    );
}

export default Home;