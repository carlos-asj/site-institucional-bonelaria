import { Outlet } from 'react-router-dom';
import { Footer } from '../components/Footer.jsx';
import { Header } from '../components/Header.jsx';
import { WppFloat } from '@/components/WppFloat.jsx';

export function RouterLayout() {
    return (
        <div className="min-h-dvh flex flex-col">
            <Header />
            <main className="flex-1 bg-white mx-auto w-full max-w-6xl px-4 py-8">
                <Outlet />
            </main>
            <Footer />
            <WppFloat />
        </div>
    )
}