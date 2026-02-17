import { Outlet } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';

export function MainLayout() {
    return (
        <div className="flex flex-col min-h-screen bg-dark-bg text-dark-text transition-colors duration-200">
            <Header />
            <CartDrawer />
            <main className="flex-1 w-full">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
