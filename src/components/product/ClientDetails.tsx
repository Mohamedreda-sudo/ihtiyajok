"use client";
import { useState } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { useTranslations } from 'next-intl';

export default function ClientDetails({ product }: { product: { id: string, title: string, price: number, fabric: string, description: string, images: string[], sizes: { size: string, inStock: boolean }[] } }) {
    const t = useTranslations('Product');
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const { addItem, setIsCartOpen } = useCartStore();
    const [openAccordion, setOpenAccordion] = useState<string | null>(null);

    const handleAddToCart = () => {
        if (!selectedSize) return;

        addItem({
            id: `${product.id}-${selectedSize}`,
            productId: product.id,
            title: product.title,
            price: product.price,
            image: product.images[0],
            size: selectedSize,
            quantity: 1
        });

        setIsCartOpen(true);
    };

    return (
        <div className="flex flex-col">
            <h1 className="text-4xl lg:text-5xl font-serif text-brand-text mb-4 tracking-tighter uppercase leading-tight">{product.title}</h1>
            <p className="font-sans text-brand-text/40 mb-8 text-[10px] tracking-[0.3em] uppercase">{product.fabric}</p>
            <p className="font-sans text-2xl text-brand-text tracking-widest mb-10 font-light">{product.price} MAD</p>

            <div className="w-12 h-[1px] bg-brand-accent/30 mb-10" />

            <p className="font-sans text-brand-text/70 leading-relaxed mb-12 text-sm md:text-base font-light italic">
                {product.description}
            </p>

            {/* Sizing Toggle */}
            <div className="mb-12">
                <div className="flex justify-between items-end mb-6">
                    <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-brand-text/50">{t('chooseSize')}</span>
                    <button className="font-sans text-[9px] tracking-[0.3em] uppercase text-brand-text hover:text-brand-accent border-b border-brand-accent transition-colors">
                        {t('sizeGuide')}
                    </button>
                </div>
                <div className="flex gap-4 flex-wrap">
                    {product.sizes.map((s: { size: string, inStock: boolean }) => (
                        <button
                            key={s.size}
                            disabled={!s.inStock}
                            onClick={() => setSelectedSize(s.size)}
                            className={`w-14 h-14 flex items-center justify-center border transition-all duration-500 rounded-sm ${!s.inStock
                                ? 'border-brand-accent/10 text-brand-text/20 cursor-not-allowed bg-[linear-gradient(to_bottom_right,transparent_calc(50%-1px),rgba(197,160,89,0.1)_50%,transparent_calc(50%+1px))]'
                                : selectedSize === s.size
                                    ? 'border-brand-text bg-brand-text text-brand-bg shadow-lg'
                                    : 'border-brand-accent/20 text-brand-text hover:border-brand-accent hover:bg-brand-accent/5'
                                }`}
                        >
                            <span className="font-sans text-xs tracking-widest uppercase">{s.size}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <button
                onClick={handleAddToCart}
                disabled={!selectedSize}
                className="w-full bg-brand-text text-brand-bg py-6 mb-16 font-sans uppercase tracking-[0.3em] text-xs hover:bg-brand-secondary hover:shadow-xl transition-all duration-500 disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
            >
                {selectedSize ? t('addToCart') : t('selectSize')}
            </button>

            {/* Accordions */}
            <div className="border-t border-brand-accent/10">
                {[
                    { id: 'fabric', title: t('fabricCare'), content: t('fabricCareContent') },
                    { id: 'shipping', title: t('shippingReturns'), content: t('shippingReturnsContent') },
                    { id: 'styling', title: t('stylingTips'), content: t('stylingTipsContent') }
                ].map((item) => (
                    <div key={item.id} className="border-b border-brand-accent/10 py-6">
                        <button
                            className="w-full flex justify-between items-center text-left group"
                            onClick={() => setOpenAccordion(openAccordion === item.id ? null : item.id)}
                        >
                            <span className="font-sans uppercase tracking-[0.2em] text-[11px] text-brand-text group-hover:text-brand-accent transition-colors">{item.title}</span>
                            <span className="font-sans text-brand-accent/50 text-xl font-light transform transition-transform duration-500">
                                {openAccordion === item.id ? '−' : '+'}
                            </span>
                        </button>
                        <div
                            className={`overflow-hidden transition-all duration-700 ease-in-out ${openAccordion === item.id ? 'max-h-60 opacity-100 mt-6' : 'max-h-0 opacity-0'
                                }`}
                        >
                            <p className="font-sans text-sm text-brand-text/60 leading-relaxed pr-8 font-light italic">
                                {item.content}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
