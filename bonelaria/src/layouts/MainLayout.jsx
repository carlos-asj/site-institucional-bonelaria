import { Header } from '../components/Header'
import { Footer } from '../components/Footer'

export function MainLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
            <Header />
            <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8">{children}</main>
            <Footer />
        </div>
    )
}