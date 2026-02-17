import { Store, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
    return (
        <footer className="bg-dark-card border-t border-dark-border mt-20">
            <div className="container px-4 md:px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2">
                            <Store className="h-6 w-6 text-primary-600" />
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-white to-gray-500">
                                LuxeMarket
                            </span>
                        </Link>
                        <p className="text-sm text-dark-muted leading-relaxed">
                            Crafting elite digital experiences. Our curated collection represents the pinnacle of modern technology and high-end design.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <Icon key={i} className="h-5 w-5 text-dark-muted hover:text-primary-400 cursor-pointer transition-all hover:scale-110" />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold mb-6 text-dark-text uppercase text-xs tracking-widest">Shop</h3>
                        <ul className="space-y-4 text-sm text-dark-muted">
                            <li><Link to="/products" className="hover:text-primary-400 transition-colors">All Products</Link></li>
                            <li><Link to="/products?category=electronics" className="hover:text-primary-400 transition-colors">Electronics</Link></li>
                            <li><Link to="/products?category=accessories" className="hover:text-primary-400 transition-colors">Accessories</Link></li>
                            <li><Link to="/products?category=premium" className="hover:text-primary-400 transition-colors">Premium Line</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-6 text-dark-text uppercase text-xs tracking-widest">Support</h3>
                        <ul className="space-y-4 text-sm text-dark-muted">
                            <li><Link to="/about" className="hover:text-primary-400 transition-colors">Our Story</Link></li>
                            <li><Link to="/contact" className="hover:text-primary-400 transition-colors">Contact Expert</Link></li>
                            <li><Link to="/shipping" className="hover:text-primary-400 transition-colors">White Glove Delivery</Link></li>
                            <li><Link to="/privacy" className="hover:text-primary-400 transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-6 text-dark-text uppercase text-xs tracking-widest">Bespoke Updates</h3>
                        <p className="text-sm text-dark-muted mb-6 leading-relaxed">
                            Join our inner circle for early access to limited edition drops and luxury insights.
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="flex-1 rounded-full border border-white/5 bg-dark-bg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500/50 transition-all"
                            />
                            <button className="bg-primary-600 hover:bg-primary-500 text-white p-2 rounded-full transition-all group">
                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-dark-border text-center text-xs text-dark-muted/50 tracking-widest uppercase">
                    © {new Date().getFullYear()} LuxeMarket. Engineered for excellence.
                </div>
            </div>
        </footer>
    );
}
