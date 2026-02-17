import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setOpen, removeFromCart, addToCart, clearCart } from '../../store/slices/cartSlice';
import { Button } from '../ui/button';
import { RootState } from '../../store/store';
import { CartItem } from '../../store/slices/cartSlice';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

export function CartDrawer() {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const dispatch = useAppDispatch();
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const { items, totalAmount, isOpen } = useAppSelector((state: RootState) => state.cart);

    const handleCheckout = () => {
        setIsCheckingOut(true);
        setTimeout(() => {
            dispatch(clearCart());
            setTimeout(() => {
                setIsCheckingOut(false);
                dispatch(setOpen(false));
            }, 3000);
        }, 1500);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => dispatch(setOpen(false))}
                        className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 transition-opacity"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: isRtl ? '-100%' : '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: isRtl ? '-100%' : '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                        className={cn(
                            "fixed top-0 h-screen w-full max-w-md bg-dark-bg/80 backdrop-blur-[32px] z-60 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col border-l border-dark-border",
                            isRtl ? "left-0 border-l-0 border-r" : "right-0"
                        )}
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-dark-border flex items-center justify-between bg-dark-card/20 backdrop-blur-xl">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-transparent flex items-center justify-center">
                                    <ShoppingBag className="h-5 w-5 text-primary-400" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold tracking-tight text-dark-text">{t('cart.title')}</h2>
                                    <span className="text-xs font-medium text-dark-muted">
                                        {items.length} {t('cart.items')}
                                    </span>
                                </div>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => dispatch(setOpen(false))}
                                className="rounded-xl hover:bg-dark-card hover:rotate-90 transition-all duration-300 h-10 w-10"
                            >
                                <X className="h-5 w-5" />
                            </Button>
                        </div>

                        {/* Items List or Success State */}
                        <div className="flex-1 overflow-y-auto p-8 space-y-6">
                            {isCheckingOut ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in zoom-in duration-500">
                                    <div className="w-24 h-24 rounded-[32px] bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                                        <CheckCircle2 className="h-12 w-12 text-green-500 animate-bounce" />
                                    </div>
                                    <div className="space-y-3">
                                        <h3 className="text-2xl font-bold text-dark-text tracking-tight">{t('cart.success')}</h3>
                                        <p className="text-dark-muted max-w-[280px] mx-auto leading-relaxed">
                                            {t('cart.successDesc')}
                                        </p>
                                    </div>
                                </div>
                            ) : items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                                    <div className="w-24 h-24 rounded-[32px] bg-dark-card border border-dark-border flex items-center justify-center text-dark-muted/20">
                                        <ShoppingBag className="h-12 w-12" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-xl font-bold text-dark-text">{t('cart.empty')}</h3>
                                        <p className="text-dark-muted max-w-[240px] leading-relaxed mx-auto">
                                            {t('cart.emptyDesc')}
                                        </p>
                                    </div>
                                    <Button
                                        onClick={() => dispatch(setOpen(false))}
                                        className="h-12 px-8 rounded-2xl font-bold"
                                    >
                                        {t('cart.startShopping')}
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {items.map((item: CartItem, index: number) => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex gap-4 group bg-dark-card/40 p-4 rounded-3xl border border-transparent hover:border-dark-border transition-all duration-300"
                                        >
                                            <div className="h-24 w-24 rounded-2xl overflow-hidden bg-dark-card border border-dark-border shrink-0">
                                                <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform group-hover:scale-110 duration-500" />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between py-1">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h4 className="font-bold text-sm text-dark-text line-clamp-1 group-hover:text-primary-400 transition-colors">{item.name}</h4>
                                                        <p className="text-xs text-dark-muted font-medium mt-0.5">{item.category}</p>
                                                    </div>
                                                    <button
                                                        onClick={() => dispatch(removeFromCart(item.id))}
                                                        className="text-dark-muted hover:text-red-500 transition-colors p-1"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </div>
                                                <div className="flex items-center justify-between mt-4">
                                                    <div className="flex items-center bg-dark-bg border border-dark-border rounded-xl overflow-hidden shadow-inner">
                                                        <button
                                                            onClick={() => dispatch(removeFromCart(item.id))}
                                                            className="p-2 hover:bg-dark-card text-dark-muted hover:text-dark-text transition-colors"
                                                        >
                                                            <Minus className="h-3 w-3" />
                                                        </button>
                                                        <span className="px-3 text-sm font-bold text-dark-text min-w-[32px] text-center">{item.quantity}</span>
                                                        <button
                                                            onClick={() => dispatch(addToCart(item))}
                                                            className="p-2 hover:bg-dark-card text-dark-muted hover:text-dark-text transition-colors"
                                                        >
                                                            <Plus className="h-3 w-3" />
                                                        </button>
                                                    </div>
                                                    <span className="font-bold text-primary-500">
                                                        {(item.price * item.quantity).toLocaleString()} {t('common.currency')}
                                                    </span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && !isCheckingOut && (
                            <div className="p-8 border-t border-dark-border space-y-6 bg-dark-card/20 backdrop-blur-xl">
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-dark-muted font-medium">{t('cart.subtotal')}</span>
                                        <span className="text-dark-text font-bold">{totalAmount.toLocaleString()} {t('common.currency')}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-dark-muted font-medium">{t('cart.shipping')}</span>
                                        <span className="text-green-500 font-bold uppercase tracking-widest text-[10px] bg-green-500/10 px-2 py-0.5 rounded-full">{t('cart.free')}</span>
                                    </div>
                                    <div className="flex justify-between text-2xl font-black pt-4 border-t border-dark-border mt-2">
                                        <span className="text-dark-text">{t('cart.total')}</span>
                                        <span className="text-primary-500">{totalAmount.toLocaleString()} {t('common.currency')}</span>
                                    </div>
                                </div>
                                <div className="space-y-3 pt-2">
                                    <Button
                                        onClick={handleCheckout}
                                        disabled={isCheckingOut}
                                        className="w-full h-16 rounded-2xl text-lg font-bold shadow-2xl shadow-primary-600/30 group relative overflow-hidden transition-all hover:scale-[1.02]"
                                    >
                                        <span className="relative z-10 flex items-center justify-center">
                                            {isCheckingOut ? t('cart.processing') : t('cart.checkout')}
                                            {!isCheckingOut && <ArrowRight className={cn("ml-2 h-5 w-5 transition-transform group-hover:translate-x-1", isRtl && "rotate-180 group-hover:-translate-x-1 ml-0 mr-2")} />}
                                        </span>
                                        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                    </Button>
                                    <button
                                        onClick={() => dispatch(clearCart())}
                                        className="w-full text-xs font-bold tracking-widest uppercase text-dark-muted hover:text-red-500 transition-colors p-2"
                                    >
                                        {t('cart.emptyBag')}
                                    </button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
