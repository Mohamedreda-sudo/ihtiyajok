"use client";
import { useEffect } from 'react';
import { Link } from '@/i18n/routing';
import { motion } from 'framer-motion';
import { useProductStore } from '@/store/useProductStore';

export default function ProductGrid() {
    const products = useProductStore((s) => s.products);
    const fetchProducts = useProductStore((s) => s.fetchProducts);

    useEffect(() => { fetchProducts(); }, [fetchProducts]);

    if (products.length === 0) {
        return (
            <div className="text-center py-24 text-neutral-400">
                <p className="text-lg">No products available yet.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-16">
            {products.map((product, index) => (
                <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group"
                >
                    <Link href={`/product/${product.slug}` as any} className="block relative aspect-[3/4] overflow-hidden mb-6 bg-brand-accent/5 border border-brand-accent/10 shadow-sm">
                        {/* Primary Image */}
                        <div
                            className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out group-hover:opacity-0"
                            style={{ backgroundImage: `url(${product.images[0] || '/product-1.jpeg'})` }}
                        />
                        {/* Secondary Image (Hover Cross-fade) */}
                        {product.images[1] && (
                            <div
                                className="absolute inset-0 w-full h-full bg-cover bg-center opacity-0 transition-opacity duration-1000 ease-in-out group-hover:opacity-100"
                                style={{ backgroundImage: `url(${product.images[1]})` }}
                            />
                        )}
                        <div className="absolute inset-0 bg-brand-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </Link>

                    <div className="flex flex-col items-center text-center px-4">
                        <Link href={`/product/${product.slug}` as any}>
                            <h3 className="font-serif text-sm uppercase text-brand-text hover:text-brand-accent transition-colors mb-2 tracking-[0.1em]">
                                {product.title}
                            </h3>
                        </Link>
                        <p className="font-sans text-brand-text/40 text-[10px] tracking-[0.2em] uppercase mb-3">
                            {product.fabric}
                        </p>
                        <p className="font-sans tracking-widest text-brand-text text-sm font-light">
                            {product.price} MAD
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
