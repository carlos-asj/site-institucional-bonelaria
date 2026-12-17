import { Outlet } from 'react-router-dom';
import { Footer } from '../components/Footer.jsx';
import { Header } from '../components/Header.jsx';

export function RouterLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
            <Header />
            <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}