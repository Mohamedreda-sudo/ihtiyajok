"use client";
import { useState } from 'react';
import ProductGrid from '@/components/collection/ProductGrid';
import { useTranslations } from 'next-intl';

const SORTS = ['Recommended', 'New Arrivals', 'Price: Low to High', 'Price: High to Low'];
const FABRICS = ['All', 'Emirati Crepe', 'Premium Nida', 'Pure Silk', 'Linen'];
const COLORS = ['All', 'Black', 'Taupe', 'Olive', 'Navy', 'Cream'];

export default function CollectionPage() {
    const t = useTranslations('Collection');
    const [activeSort, setActiveSort] = useState('Recommended');
    const [activeFabric, setActiveFabric] = useState('All');

    return (
        <div className="pt-44 min-h-screen bg-brand-bg">
            {/* Header */}
            <div className="container mx-auto px-6 py-12 text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-serif text-brand-text tracking-wide mb-4">{t('title')}</h1>
                <p className="font-sans text-brand-text/70 max-w-2xl text-sm leading-relaxed">
                    {t('description')}
                </p>
            </div>

            {/* Sticky Filter Toolbar */}
            <div className="sticky top-[72px] md:top-[88px] z-30 bg-brand-bg/95 backdrop-blur-md border-y border-brand-accent/20 py-4 mb-12">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex gap-6 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                        <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs font-sans tracking-widest uppercase text-brand-text/50">{t('fabric')}</span>
                            {FABRICS.map(fabric => (
                                <button
                                    key={fabric}
                                    onClick={() => setActiveFabric(fabric)}
                                    className={`text-xs font-sans tracking-widest uppercase px-3 py-1 rounded-full transition-colors ${activeFabric === fabric ? 'bg-brand-text text-brand-bg' : 'text-brand-text hover:bg-brand-accent/10'
                                        }`}
                                >
                                    {fabric}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                        <span className="text-xs font-sans tracking-widest uppercase text-brand-text/50">{t('sort')}</span>
                        <select
                            value={activeSort}
                            onChange={(e) => setActiveSort(e.target.value)}
                            className="bg-transparent text-xs font-sans tracking-widest uppercase text-brand-text outline-none cursor-pointer"
                        >
                            {SORTS.map(sort => (
                                <option key={sort} value={sort}>{sort}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="container mx-auto px-6 pb-24">
                <ProductGrid />
            </div>
        </div>
    );
}
