import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, User, LogOut, Heart } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { cn } from '../../lib/utils';
import { RootState } from '../../store/store';
import { setSearchQuery } from '../../store/slices/searchSlice';
import { toggleCart } from '../../store/slices/cartSlice';
import { logout } from '../../store/slices/authSlice';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header() {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [isScrolled, setIsScrolled] = useState(false);
    const searchQuery = useAppSelector((state: RootState) => state.search.query);
    const { isAuthenticated, user } = useAppSelector((state: RootState) => state.auth);
    const { items: wishlistItems } = useAppSelector((state: RootState) => state.wishlist);
    const cartQuantity = useAppSelector((state: RootState) => state.cart.totalQuantity);
    const wishlistQuantity = wishlistItems.length;

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        dispatch(setSearchQuery(query));
        if (location.pathname !== '/products' && query.trim().length > 0) {
            navigate('/products');
        }
    };

    return (
        <header
            className={cn(
                'fixed top-0 w-full z-50 transition-all duration-300 border-b',
                isScrolled
                    ? 'bg-dark-bg/80 backdrop-blur-md py-3 border-dark-border shadow-sm'
                    : 'bg-transparent py-5 border-transparent'
            )}
        >
            <div className="container px-4 flex items-center justify-between mx-auto">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 rounded-xl bg-transparent flex items-center justify-center group-hover:scale-110 group-hover:bg-primary-500/10 transition-all duration-300">
                        <ShoppingBag className="text-primary-500 w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold tracking-tighter text-dark-text">
                        LuxeMarket
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link to="/" className="text-sm font-medium text-dark-muted hover:text-dark-text transition-colors">{t('nav.home')}</Link>
                    <Link to="/products" className="text-sm font-medium text-dark-muted hover:text-dark-text transition-colors">{t('nav.products')}</Link>
                    <Link to="/about" className="text-sm font-medium text-dark-muted hover:text-dark-text transition-colors">{t('nav.about')}</Link>
                    <Link to="/contact" className="text-sm font-medium text-dark-muted hover:text-dark-text transition-colors">{t('nav.contact')}</Link>
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-2 md:gap-4">
                    <LanguageSwitcher />

                    <div className="hidden sm:flex items-center relative group">
                        <Search className="absolute left-3 w-4 h-4 text-dark-muted group-focus-within:text-primary-400 transition-colors" />
                        <Input
                            placeholder={t('common.search')}
                            value={searchQuery}
                            onChange={handleSearch}
                            className="pl-10 w-48 lg:w-64 bg-dark-card/50 border-white/5 focus:bg-dark-card focus:border-primary-500/50 transition-all rounded-full h-10 text-sm"
                        />
                    </div>

                    <Link to="/wishlist">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-dark-muted hover:text-white relative"
                        >
                            <Heart className="w-5 h-5" />
                            {wishlistQuantity > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white dark:border-dark-bg animate-in zoom-in">
                                    {wishlistQuantity}
                                </span>
                            )}
                        </Button>
                    </Link>

                    <Button
                        variant="ghost"
                        size="icon"
                        className="text-dark-muted hover:text-white relative"
                        onClick={() => dispatch(toggleCart())}
                    >
                        <ShoppingBag className="w-5 h-5" />
                        {cartQuantity > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white dark:border-dark-bg animate-in zoom-in">
                                {cartQuantity}
                            </span>
                        )}
                    </Button>
                    {isAuthenticated ? (
                        <div className="flex items-center gap-4">
                            <div className="hidden md:flex flex-col items-end">
                                <span className="text-xs font-bold text-dark-text">{user?.name}</span>
                                <span className="text-[10px] text-dark-muted">{user?.email}</span>
                            </div>
                            <div className="relative group">
                                <button className="w-10 h-10 rounded-full bg-dark-card border border-dark-border flex items-center justify-center overflow-hidden hover:border-primary-500/50 transition-all">
                                    {user?.avatar ? (
                                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <User className="w-5 h-5 text-dark-muted" />
                                    )}
                                </button>
                                <div className="absolute right-0 top-full mt-2 w-48 bg-dark-card border border-dark-border rounded-2xl shadow-2xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                                    <Link to="/profile" className="flex items-center gap-3 px-4 py-3 text-sm text-dark-text hover:bg-dark-bg transition-colors">
                                        <User className="w-4 h-4" /> {t('nav.profile')}
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-900/10 transition-colors"
                                    >
                                        <LogOut className="w-4 h-4" /> {t('nav.logout')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="hidden sm:flex items-center gap-2 text-sm font-bold text-dark-text hover:text-primary-400 transition-colors">
                                <User className="w-5 h-5" />
                                {t('nav.login')}
                            </Link>
                            <Link to="/register">
                                <Button className="hidden md:flex shadow-md hover:shadow-lg transition-shadow rounded-full px-6">
                                    {t('nav.register')}
                                </Button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
