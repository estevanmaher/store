import { useParams, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { addToCart } from '../store/slices/cartSlice';
import { Button } from '../components/ui/button';
import { ArrowLeft, ShoppingCart, Package, Truck, ShieldCheck } from 'lucide-react';
import { RootState } from '../store/store';
import { Product } from '../store/slices/productsSlice';
import { useTranslation } from 'react-i18next';

export function ProductDetailsPage() {
    const { t } = useTranslation();
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const product = useAppSelector((state: RootState) =>
        state.products.items.find((p: Product) => p.id === id)
    );

    if (!product) {
        return (
            <div className="container px-4 py-20 text-center space-y-6 mx-auto pt-40">
                <h2 className="text-3xl font-bold text-dark-text">{t('product.notFound')}</h2>
                <Button onClick={() => navigate('/products')} className="rounded-full">
                    {t('nav.products')}
                </Button>
            </div>
        );
    }

    return (
        <div className="container px-4 py-12 space-y-20 mx-auto pt-32">
            <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="hover:translate-x-[-4px] transition-transform text-dark-muted hover:text-dark-text"
            >
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t('product.back')}
            </Button>

            <div className="grid lg:grid-cols-2 gap-16">
                {/* Product Image */}
                <div className="aspect-square rounded-[40px] overflow-hidden bg-dark-card border border-dark-border animate-in fade-in slide-in-from-bottom-8 duration-500">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                </div>

                {/* Product Info */}
                <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500 delay-100">
                    <div className="space-y-4">
                        <span className="text-sm font-bold tracking-widest uppercase text-primary-400">
                            {product.category}
                        </span>
                        <h1 className="text-5xl font-extrabold text-dark-text tracking-tighter">{product.name}</h1>
                        <p className="text-3xl font-bold text-primary-400">{product.price} {t('common.currency')}</p>
                    </div>

                    <p className="text-xl text-dark-muted leading-relaxed">
                        {product.description}
                    </p>

                    <div className="space-y-6 pt-8 border-t border-dark-border">
                        <h3 className="text-lg font-bold text-dark-text uppercase tracking-widest">{t('product.specifications')}</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {(Object.entries(product.specs) as [string, string][]).map(([key, val]) => (
                                <div key={key} className="p-5 rounded-3xl bg-dark-bg border border-dark-border group hover:border-primary-500/30 transition-colors">
                                    <p className="text-xs text-dark-muted uppercase font-bold mb-1 group-hover:text-primary-400 transition-colors">{key}</p>
                                    <p className="font-semibold text-dark-text">{val}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex gap-4 pt-8">
                        <Button
                            className="flex-1 h-16 text-lg rounded-2xl shadow-xl shadow-primary-500/20 font-bold uppercase tracking-widest hover:scale-[1.02] transition-all"
                            onClick={() => dispatch(addToCart(product))}
                        >
                            <ShoppingCart className="mr-3 h-6 w-6" />
                            {t('common.addToCart')}
                        </Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4 pt-10 border-t border-dark-border">
                        <div className="flex flex-col items-center gap-2 text-center text-xs text-dark-muted font-bold uppercase tracking-tighter">
                            <div className="w-10 h-10 rounded-full bg-dark-card border border-dark-border flex items-center justify-center mb-1">
                                <Truck className="h-5 w-5 text-primary-400" />
                            </div>
                            {t('product.delivery')}
                        </div>
                        <div className="flex flex-col items-center gap-2 text-center text-xs text-dark-muted font-bold uppercase tracking-tighter">
                            <div className="w-10 h-10 rounded-full bg-dark-card border border-dark-border flex items-center justify-center mb-1">
                                <ShieldCheck className="h-5 w-5 text-primary-400" />
                            </div>
                            {t('product.warranty')}
                        </div>
                        <div className="flex flex-col items-center gap-2 text-center text-xs text-dark-muted font-bold uppercase tracking-tighter">
                            <div className="w-10 h-10 rounded-full bg-dark-card border border-dark-border flex items-center justify-center mb-1">
                                <Package className="h-5 w-5 text-primary-400" />
                            </div>
                            {t('product.returns')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
