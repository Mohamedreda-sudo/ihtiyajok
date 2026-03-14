"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/useCartStore';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useRouter, usePathname } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

export default function CartDrawer() {
    const pathname = usePathname();
    const t = useTranslations('Cart');
    const { isCartOpen, setIsCartOpen, items, removeItem, updateQuantity, getTotalPrice } = useCartStore();
    const router = useRouter();

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleCheckout = () => {
        setIsCartOpen(false);
        router.push('/checkout');
    };

    if (pathname.includes('/portal') || !isMounted) return null;

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-bg shadow-2xl z-50 flex flex-col border-l border-brand-accent/10 cursor-default"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-8 border-b border-brand-accent/10">
                            <h2 className="font-serif text-2xl text-brand-text tracking-widest uppercase">{t('title')}</h2>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="text-brand-text hover:text-brand-accent transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-8">
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-brand-text/30">
                                    <ShoppingBag className="w-12 h-12 mb-6 opacity-50 stroke-1" />
                                    <p className="font-sans uppercase tracking-[0.3em] text-[10px]">{t('empty')}</p>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <div key={item.id} className="flex gap-6">
                                        <div className="w-20 h-28 bg-brand-accent/5 relative overflow-hidden flex-shrink-0 border border-brand-accent/10">
                                            {item.image && (
                                                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                            )}
                                        </div>
                                        <div className="flex-1 flex flex-col pt-1">
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="space-y-1">
                                                    <h3 className="font-serif text-sm uppercase text-brand-text tracking-wide">{item.title}</h3>
                                                    <p className="text-[10px] font-sans text-brand-text/40 uppercase tracking-widest">{t('size')} {item.size}</p>
                                                </div>
                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="text-[10px] font-sans uppercase tracking-widest text-brand-text/30 hover:text-brand-accent transition-colors"
                                                >
                                                    {t('remove')}
                                                </button>
                                            </div>
                                            <div className="mt-auto flex justify-between items-end">
                                                <div className="flex items-center border border-brand-accent/20">
                                                    <button
                                                        className="p-1 px-2 text-brand-text hover:bg-brand-accent/10 transition-colors"
                                                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                                    >
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="px-3 text-xs font-sans text-brand-text min-w-[24px] text-center">{item.quantity}</span>
                                                    <button
                                                        className="p-1 px-2 text-brand-text hover:bg-brand-accent/10 transition-colors"
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    >
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                                <span className="font-sans text-xs text-brand-text tracking-widest uppercase">{item.price * item.quantity} MAD</span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="p-8 border-t border-brand-accent/10 bg-white/30 backdrop-blur-md">
                                <div className="flex justify-between items-center mb-8">
                                    <span className="font-sans uppercase text-brand-text/40 tracking-[0.3em] text-[10px]">{t('total')}</span>
                                    <span className="font-sans text-brand-text text-xl tracking-widest uppercase font-light">{getTotalPrice()} MAD</span>
                                </div>
                                <button
                                    onClick={handleCheckout}
                                    className="w-full bg-brand-text text-brand-bg py-5 font-sans uppercase tracking-[0.3em] text-xs hover:bg-brand-secondary transition-all duration-300"
                                >
                                    {t('checkout')}
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
