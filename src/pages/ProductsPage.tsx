import { useAppSelector } from '../store/hooks';
import { ProductGrid } from '../components/products/ProductGrid';
import { Button } from '../components/ui/button';
import { useState } from 'react';
import { RootState } from '../store/store';
import { Product } from '../store/slices/productsSlice';

const CATEGORIES = ['All', 'Electronics', 'Accessories', 'Photography'];

export function ProductsPage() {
    const products = useAppSelector((state: RootState) => state.products.items);
    const searchQuery = useAppSelector((state: RootState) => state.search.query);
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredProducts = products.filter((p: Product) => {
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="container px-4 py-12 space-y-12 mx-auto">
            <header className="space-y-4 text-center max-w-2xl mx-auto pt-20">
                <h1 className="text-5xl font-extrabold text-dark-text tracking-tight">Shop Collection</h1>
                <p className="text-dark-muted leading-relaxed">
                    Explore our professional-grade electronics and high-end accessories curated for innovators.
                </p>
            </header>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3">
                {CATEGORIES.map((cat) => (
                    <Button
                        key={cat}
                        variant={selectedCategory === cat ? "default" : "outline"}
                        onClick={() => setSelectedCategory(cat)}
                        className="rounded-full px-6"
                    >
                        {cat}
                    </Button>
                ))}
            </div>

            <ProductGrid products={filteredProducts} />
        </div>
    );
}
