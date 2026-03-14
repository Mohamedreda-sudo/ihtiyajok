"use client";
import { useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { useProductStore } from '@/store/useProductStore';

export default function ProductShowcase() {
    const t = useTranslations('Home.FeaturedCategories');
    const products = useProductStore((s) => s.products);
    const fetchProducts = useProductStore((s) => s.fetchProducts);
    
    // Show all active products for the catalog feel
    const allProducts = useMemo(() => products, [products]);

    useEffect(() => { fetchProducts(); }, [fetchProducts]);

    if (allProducts.length === 0) return null;

    return (
        <section className="relative pt-48 md:pt-72 pb-24 md:pb-32 bg-brand-bg overflow-hidden">
            {/* Elegant Background Accents */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
            
            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
                    <div className="max-w-2xl">
                        <motion.span 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-[10px] uppercase tracking-[0.8em] text-brand-accent font-bold mb-8 block"
                        >
                            {new Date().getFullYear()} Perspective
                        </motion.span>
                        <motion.h2 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true }}
                            className="text-6xl md:text-9xl font-serif text-brand-espresso mb-10 leading-[0.85] tracking-tighter"
                        >
                            {t('title').split(' ')[0]} <br/> 
                            <span className="italic font-extralight text-brand-accent ml-0 md:ml-32">
                                {t('title').split(' ').slice(1).join(' ')}
                            </span>
                        </motion.h2>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        viewport={{ once: true }}
                        className="pb-6"
                    >
                        <Link href="/collection" className="group flex items-center gap-10 text-[10px] uppercase tracking-[0.6em] text-brand-espresso font-black">
                            <span>{t('viewAll')}</span>
                            <div className="relative w-20 h-[1px] bg-brand-accent/30 overflow-hidden">
                                <div className="absolute inset-0 bg-brand-espresso translate-x-[-105%] group-hover:translate-x-0 transition-transform duration-700" />
                            </div>
                        </Link>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-32">
                    {allProducts.map((product, idx) => (
                        <motion.div 
                            key={product.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.5, delay: (idx % 3) * 0.15, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="group"
                        >
                            <Link href={`/product/${product.slug}` as any} className="block relative aspect-[3/4] overflow-hidden mb-10 bg-brand-mocha/5">
                                <img 
                                    src={product.images[0] || '/product-1.jpeg'}
                                    alt={product.title}
                                    className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-[2s] ease-out group-hover:scale-110"
                                />
                                {/* Sophisticated Reveal Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-1000" />
                                
                                <div className="absolute inset-0 border-[0.5px] border-brand-accent/0 group-hover:border-brand-accent/20 transition-all duration-1000 m-4" />
                                
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">
                                    <span className="inline-block border border-brand-bg/50 backdrop-blur-md px-10 py-4 text-[9px] uppercase tracking-[0.6em] text-brand-bg font-bold">
                                        View Detail
                                    </span>
                                </div>
                            </Link>

                            <div className="flex flex-col gap-4 text-center md:text-left">
                                <div className="flex flex-col md:flex-row justify-between items-baseline gap-2">
                                    <h3 className="text-2xl font-serif text-brand-espresso tracking-tight group-hover:text-brand-accent transition-colors duration-500">
                                        {product.title}
                                    </h3>
                                    <span className="text-xs font-sans text-brand-espresso font-bold tracking-[0.1em]">
                                        {product.price} MAD
                                    </span>
                                </div>
                                <div className="h-[1px] w-full bg-brand-espresso/5 relative overflow-hidden">
                                     <div className="absolute inset-0 bg-brand-accent/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-1000" />
                                </div>
                                <p className="text-[9px] uppercase tracking-[0.4em] text-brand-espresso/40 font-medium">
                                    Collection No. {idx + 1}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
