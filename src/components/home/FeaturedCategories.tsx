"use client";
import { useEffect, useMemo } from 'react';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { useProductStore } from '@/store/useProductStore';

export default function FeaturedCategories() {
    const t = useTranslations('Home.FeaturedCategories');
    const products = useProductStore((s) => s.products);
    const fetchProducts = useProductStore((s) => s.fetchProducts);
    const featuredProducts = useMemo(() => products.filter((p) => p.featured), [products]);

    useEffect(() => { fetchProducts(); }, [fetchProducts]);

    if (featuredProducts.length === 0) return null;

    return (
        <section className="py-24 md:py-32 bg-brand-bg px-4 md:px-8 border-t border-brand-accent/5">
            <div className="container mx-auto max-w-7xl">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-serif text-brand-text mb-4 tracking-tighter">
                        {t('title')}
                    </h2>
                    <div className="w-12 h-[1px] bg-brand-accent mx-auto" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {featuredProducts.slice(0, 4).map((product) => (
                        <div key={product.id} className="group flex flex-col items-center text-center">
                            <Link href={`/product/${product.slug}` as any} className="w-full relative aspect-[3/4] overflow-hidden mb-8 block bg-white/50 border border-brand-accent/5 shadow-sm">
                                <img
                                    src={product.images[0] || '/product-1.jpeg'}
                                    alt={product.title}
                                    className="object-cover w-full h-full transition-transform duration-1000 ease-out group-hover:scale-110"
                                />
                                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-brand-bg/90 backdrop-blur-sm border-t border-brand-accent/20">
                                     <span className="text-[10px] uppercase tracking-widest text-brand-text font-medium">Quick View</span>
                                </div>
                            </Link>
                            <Link href={`/product/${product.slug}` as any} className="space-y-3">
                                <h3 className="text-sm md:text-base font-serif text-brand-text hover:text-brand-accent transition-colors uppercase tracking-[0.1em]">
                                    {product.title}
                                </h3>
                                <p className="text-xs text-brand-text/50 font-sans tracking-[0.15em]">{product.price} MAD</p>
                            </Link>
                            
                            <div className="mt-8 w-full">
                                <button className="w-full bg-brand-text text-brand-bg py-4 px-6 text-[10px] uppercase tracking-[0.2em] font-sans hover:bg-brand-secondary transition-all duration-300">
                                    {t('addToCart')}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-24">
                    <Link href="/collection" className="group relative inline-flex items-center justify-center px-12 py-5 border border-brand-text text-brand-text transition-all duration-500 hover:bg-brand-text hover:text-brand-bg whitespace-nowrap">
                        <span className="relative z-10 uppercase text-xs tracking-[0.25em] font-sans">{t('viewAll')}</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
