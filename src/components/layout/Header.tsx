"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, usePathname } from '@/i18n/routing';
import { useTranslations, useLocale } from 'next-intl';
import { ShoppingBag, Menu, X } from 'lucide-react';

export default function Header() {
    const t = useTranslations('Header');
    const locale = useLocale();
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { key: 'shop', href: '/collection' },
        { key: 'about', href: '/about' },
        { key: 'contact', href: '/contact' }
    ];

    const isPortal = pathname.includes('/portal');

    // Completely remove header from portal/dashboard
    if (isPortal) return null;

    // List of paths that should always use the "scrolled" (dark) header style
    const isProductPage = pathname.includes('/product/');
    
    // Visibility logic: Force Espresso (dark) text on product pages or when scrolled
    const displayScrolled = isScrolled || isProductPage;
    const textColor = displayScrolled ? 'text-brand-espresso' : 'text-brand-bg';
    const bgColor = displayScrolled ? 'bg-brand-bg/95 backdrop-blur-md border-b border-brand-accent/20' : 'bg-transparent';
    const accentColor = 'text-brand-accent';

    return (
        <header 
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${bgColor} ${isScrolled ? 'py-4' : 'py-8'}`}
        >
            {/* Promotional Top Bar */}
            <AnimatePresence>
                {!isScrolled && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="w-full bg-brand-accent overflow-hidden"
                    >
                        <div className="container mx-auto px-6 py-2">
                             <p className="text-[9px] uppercase tracking-[0.4em] text-brand-deep text-center font-bold">
                                {t('promotionalQuote')}
                             </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="container mx-auto px-6 md:px-12">
                <div className="flex items-center justify-between">
                    
                    {/* Logo Section */}
                    <div className="flex-1 flex items-center gap-8">
                        <Link href="/" className="group flex flex-col items-center">
                            <span className={`font-serif tracking-[0.4em] uppercase transition-all duration-500 font-medium ${isScrolled ? 'text-lg' : 'text-2xl'} ${textColor} group-hover:text-brand-accent`}>
                                Ihtiyajok
                            </span>
                            <span className={`font-sans text-[7px] tracking-[0.6em] uppercase transition-all duration-500 overflow-hidden ${isScrolled ? 'h-0 opacity-0' : 'h-3 opacity-100 mt-2 font-black text-brand-accent'}`}>
                                Perspective in Detail
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-16 flex-1 justify-center">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.key}
                                href={link.href as any} 
                                className={`group relative py-2 text-[10px] uppercase font-bold tracking-[0.4em] transition-all duration-300 ${textColor} hover:text-brand-accent`}
                            >
                                {t(link.key)}
                                <motion.div 
                                    className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                                />
                            </Link>
                        ))}
                    </nav>

                    {/* Actions Section */}
                    <div className="flex-1 flex items-center justify-end gap-6 md:gap-10">
                        {/* Language Toggle */}
                        <div className="hidden md:flex items-center gap-4 border-r border-brand-accent/20 pr-10">
                            {['en', 'fr', 'ar'].map((l) => (
                                <Link
                                    key={l}
                                    href={pathname as any}
                                    locale={l as any}
                                    className={`text-[10px] uppercase tracking-widest transition-colors ${locale === l ? 'text-brand-accent font-bold' : `${textColor}/40 hover:text-brand-accent`}`}
                                >
                                    {l}
                                </Link>
                            ))}
                        </div>
                        
                        <Link href="/cart" className="relative group" aria-label="Cart">
                            <ShoppingBag size={18} className={`${textColor} group-hover:text-brand-accent transition-colors`} />
                            <span className="absolute -top-1 -right-1 w-3 h-3 bg-brand-accent text-brand-deep text-[7px] rounded-full flex items-center justify-center font-bold">
                                0
                            </span>
                        </Link>

                        {/* Mobile Menu Toggle */}
                        <button 
                            className={`lg:hidden ${textColor}`}
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div 
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'tween', duration: 0.5 }}
                        className="fixed inset-0 bg-brand-deep z-[60] flex flex-col p-12"
                    >
                        <div className="flex justify-between items-center mb-24">
                            <span className="font-serif text-brand-bg text-2xl tracking-[0.3em] uppercase">Ihtiyajok</span>
                            <button onClick={() => setIsMobileMenuOpen(false)} className="text-brand-bg">
                                <X size={32} />
                            </button>
                        </div>

                        <nav className="flex flex-col gap-12">
                            {navLinks.map((link) => (
                                <Link 
                                    key={link.key}
                                    href={link.href as any} 
                                    className="text-brand-bg text-4xl font-serif tracking-tighter hover:text-brand-accent transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {t(link.key)}
                                </Link>
                            ))}
                        </nav>

                        <div className="mt-auto pt-12 border-t border-brand-accent/20 flex flex-col gap-12">
                             <div className="flex gap-8">
                                {['en', 'fr', 'ar'].map((l) => (
                                    <Link
                                        key={l}
                                        href={pathname as any}
                                        locale={l as any}
                                        className={`text-sm uppercase tracking-widest ${locale === l ? 'text-brand-accent font-bold' : 'text-brand-bg/40'}`}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {l === 'en' ? 'English' : l === 'fr' ? 'Français' : 'العربية'}
                                    </Link>
                                ))}
                             </div>
                             <p className="text-[10px] text-brand-bg/40 uppercase tracking-[0.4em]">Perspective in Detail</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
