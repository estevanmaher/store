import { useAppSelector, useAppDispatch } from '../store/hooks';
import { RootState } from '../store/store';
import { ProductCard } from '../components/products/ProductCard';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Product } from '../store/slices/productsSlice';
import { useTranslation } from 'react-i18next';
import { addToCart } from '../store/slices/cartSlice';

export function WishlistPage() {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const wishlistItems = useAppSelector((state: RootState) => state.wishlist.items);

    return (
        <div className="container mx-auto px-4 py-20 space-y-12">
            <header className="max-w-3xl space-y-4 pt-10">
                <h1 className="text-5xl font-extrabold tracking-tighter text-dark-text">{t('nav.wishlist')}</h1>
                <p className="text-xl text-dark-muted">
                    Your curated selection of elite digital products.
                </p>
                {wishlistItems.length > 0 && (
                    <Button onClick={() => wishlistItems.forEach((item: Product) => dispatch(addToCart(item)))} className="rounded-full">
                        {t('common.addAllToCart')}
                    </Button>
                )}
            </header>

            {wishlistItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
                    <div className="w-24 h-24 rounded-full bg-dark-card border border-dark-border flex items-center justify-center">
                        <Heart className="h-12 w-12 text-dark-muted" />
                    </div>
                    <div className="space-y-2">
                        <h2 className="text-2xl font-bold text-dark-text">Your Wishlist is Empty</h2>
                        <p className="text-dark-muted max-w-sm mx-auto">
                            Seems like you haven't added any premium pieces to your collection yet.
                        </p>
                    </div>
                    <Link to="/products">
                        <Button className="rounded-full h-12 px-8">
                            Explore Products
                        </Button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {wishlistItems.map((product: Product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}
