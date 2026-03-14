"use client";
import { useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { useProductStore } from '@/store/useProductStore';

export default function EditorialGrid() {
    const t = useTranslations('Home.FeaturedCategories');
    const products = useProductStore((s) => s.products);
    const fetchProducts = useProductStore((s) => s.fetchProducts);
    const featuredProducts = useMemo(() => products.filter((p) => p.featured), [products]);

    useEffect(() => { fetchProducts(); }, [fetchProducts]);

    if (featuredProducts.length === 0) return null;

    // We'll take top 3 for a curated feel
    const curated = featuredProducts.slice(0, 3);

    return (
        <section className="py-24 md:py-48 bg-brand-secondary overflow-hidden relative">
            {/* Subtle Gradient Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/10 rounded-full blur-[150px] pointer-events-none" />

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                    <div className="max-w-xl">
                        <motion.h2 
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-8xl font-serif text-brand-bg mb-8 leading-tight tracking-tighter"
                        >
                            Curated <span className="italic font-extralight text-brand-accent">Spotlight</span>
                        </motion.h2>
                        <motion.p 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.3 }}
                            viewport={{ once: true }}
                            className="font-sans text-xs md:text-sm text-brand-bg/50 leading-relaxed uppercase tracking-[0.3em] font-light"
                        >
                            Selectively chosen for the discerning eye. Experience the fusion of tradition and contemporary elegance.
                        </motion.p>
                    </div>
                    <Link href="/collection" className="group flex items-center gap-6 text-[10px] uppercase tracking-[0.5em] text-brand-bg border-b border-brand-accent/30 pb-3">
                         <span className="group-hover:text-brand-accent transition-colors">Complete Archive</span>
                         <div className="w-10 h-[1px] bg-brand-accent group-hover:w-16 transition-all duration-700" />
                    </Link>
                </div>

                {/* Asymmetric Editorial Grid */}
                <div className="grid grid-cols-12 gap-8 md:gap-20">
                    {/* Main Featured (Left - Span 7) */}
                    {curated[0] && (
                        <motion.div 
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true }}
                            className="col-span-12 md:col-span-7 group"
                        >
                            <Link href={`/product/${curated[0].slug}` as any} className="block relative aspect-[4/5] overflow-hidden mb-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border border-white/5">
                                <img 
                                    src={curated[0].images[0]} 
                                    alt={curated[0].title}
                                    className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-[1.5s] group-hover:scale-110"
                                />
                                <div className="absolute top-10 left-10 bg-brand-deep/80 backdrop-blur-xl px-8 py-5 border border-brand-accent/20">
                                    <span className="text-[9px] uppercase tracking-[0.5em] font-bold text-brand-accent">The Masterpiece</span>
                                </div>
                            </Link>
                            <div className="flex justify-between items-start pr-12">
                                <div>
                                    <h3 className="text-3xl md:text-4xl font-serif text-brand-bg mb-3 uppercase tracking-tighter">{curated[0].title}</h3>
                                    <p className="text-[10px] uppercase tracking-[0.4em] text-brand-accent/70 font-sans italic">Premium Collection</p>
                                </div>
                                <span className="font-sans text-2xl text-brand-bg/30 font-light">{curated[0].price} MAD</span>
                            </div>
                        </motion.div>
                    )}

                    {/* Secondary Items (Right Stack) */}
                    <div className="col-span-12 md:col-span-5 flex flex-col justify-center gap-32 md:gap-64 md:pt-64">
                        {curated.slice(1).map((product, idx) => (
                            <motion.div 
                                key={product.id}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1.2, delay: idx * 0.2, ease: [0.22, 1, 0.36, 1] }}
                                viewport={{ once: true }}
                                className={`group ${idx % 2 === 0 ? 'ml-0 md:ml-16' : 'mr-0 md:mr-16'}`}
                            >
                                <Link href={`/product/${product.slug}` as any} className="block relative aspect-[3/4] overflow-hidden mb-8 shadow-2xl border border-white/5">
                                    <img 
                                        src={product.images[0]} 
                                        alt={product.title}
                                        className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-110 opacity-80 group-hover:opacity-100"
                                    />
                                </Link>
                                <div className="flex flex-col gap-3">
                                    <h3 className="text-xl font-serif text-brand-bg uppercase tracking-[0.2em] group-hover:text-brand-accent transition-colors">{product.title}</h3>
                                    <span className="text-[10px] text-brand-bg/40 font-sans tracking-[0.3em] font-light">{product.price} MAD</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
