import { ArrowRight, ShoppingBag, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ProductGrid } from '../components/products/ProductGrid';
import { useAppSelector } from '../store/hooks';
import { RootState } from '../store/store';
import { useTranslation } from 'react-i18next';

export function HomePage() {
    const { t } = useTranslation();
    const products = useAppSelector((state: RootState) => state.products.items).slice(0, 4);

    return (
        <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80"
                        alt="Hero"
                        className="w-full h-full object-cover opacity-60 dark:opacity-50"
                    />
                    <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-dark-bg" />
                </div>

                <div className="container relative z-10 px-4">
                    <div className="max-w-3xl space-y-8 animate-fade-in-up">
                        <h1 className="text-6xl md:text-8xl font-extrabold leading-tight tracking-tighter text-dark-text">
                            {t('hero.title')}
                        </h1>
                        <p className="text-xl text-dark-muted max-w-xl leading-relaxed">
                            {t('hero.subtitle')}
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/products">
                                <Button size="lg" className="h-14 px-8 text-lg rounded-full">
                                    {t('hero.cta')}
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                            <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-dark-border text-dark-muted hover:text-dark-text hover:bg-dark-card transition-all">
                                View Lookbook
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="container px-4 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-900/10 blur-[120px] rounded-full -z-10" />
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { icon: ShoppingBag, title: "Fast Shipping", desc: "Global delivery in record time with real-time tracking." },
                        { icon: ShieldCheck, title: "Secure Payments", desc: "Top-tier encryption protecting your transactions and data." },
                        { icon: Zap, title: "Instant Support", desc: "Our premium concierge service is available round the clock." }
                    ].map((feature, i) => (
                        <div key={i} className="p-8 rounded-3xl bg-dark-card border border-dark-border hover:shadow-lg transition-all duration-300 group">
                            <div className="h-12 w-12 rounded-2xl bg-transparent border border-white/10 flex items-center justify-center mb-6 group-hover:bg-primary-500/20 transition-colors duration-300">
                                <feature.icon className="h-6 w-6 text-primary-500" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-dark-text">{feature.title}</h3>
                            <p className="text-dark-muted leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section className="container px-4 space-y-12">
                <div className="flex justify-between items-end">
                    <div className="space-y-4">
                        <h2 className="text-4xl font-bold text-dark-text tracking-tight">Featured Arrivals</h2>
                        <p className="text-dark-muted max-w-lg">Hand-picked selections from our latest season of high-performance gear.</p>
                    </div>
                    <Link to="/products" className="text-primary-400 font-bold hover:underline hidden md:block">
                        View All
                    </Link>
                </div>

                <ProductGrid products={products} />
            </section>
        </div>
    );
}
