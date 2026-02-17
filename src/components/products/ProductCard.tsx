import { motion } from 'framer-motion';
import { Star, ShoppingCart, Info, Heart } from 'lucide-react';
import { Button } from '../ui/button';
import { Product } from '../../store/slices/productsSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { addToCart } from '../../store/slices/cartSlice';
import { toggleWishlist } from '../../store/slices/wishlistSlice';
import { Link } from 'react-router-dom';
import { RootState } from '../../store/store';
import { cn } from '../../lib/utils';
import { useTranslation } from 'react-i18next';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const wishlistItems = useAppSelector((state: RootState) => state.wishlist.items);
    const isInWishlist = wishlistItems.some((item: Product) => item.id === product.id);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative bg-dark-card rounded-[32px] border border-dark-border overflow-hidden hover:border-primary-500/50 hover:shadow-2xl hover:shadow-primary-600/10 transition-all duration-500"
        >
            {/* Image Section */}
            <div className="relative aspect-4/5 overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-dark-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Wishlist Button Overlay */}
                <button
                    onClick={() => dispatch(toggleWishlist(product))}
                    className={cn(
                        "absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 z-10",
                        isInWishlist
                            ? "bg-red-500 text-white"
                            : "bg-white/10 text-white hover:bg-white hover:text-red-500"
                    )}
                >
                    <Heart className={cn("w-5 h-5", isInWishlist && "fill-current")} />
                </button>

                {/* Quick Actions Overlay */}
                <div className="absolute bottom-4 left-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex gap-2">
                    <Button
                        variant="default"
                        className="flex-1 shadow-lg"
                        onClick={() => dispatch(addToCart(product))}
                    >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        {t('common.addToCart')}
                    </Button>
                    <Link to={`/products/${product.id}`}>
                        <Button variant="outline" size="icon" className="bg-dark-card border-dark-border shadow-lg">
                            <Info className="h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-transparent border border-white/10 text-dark-muted group-hover:text-primary-400 transition-colors">
                        {product.category}
                    </span>
                    <div className="flex items-center gap-1 text-sm font-medium text-dark-muted">
                        <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                        {product.rating}
                    </div>
                </div>

                <Link to={`/products/${product.id}`}>
                    <h3 className="text-lg font-bold mb-1 text-dark-text group-hover:text-primary-400 transition-colors line-clamp-1">
                        {product.name}
                    </h3>
                </Link>
                <p className="text-sm text-dark-muted mb-4 line-clamp-2 leading-relaxed">
                    {product.description}
                </p>

                <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold text-primary-300">
                        {product.price} {t('common.currency')}
                    </span>
                    <span className="text-xs text-dark-muted">
                        {product.stock} {t('common.stock')}
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
