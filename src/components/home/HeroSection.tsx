"use client";
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

export default function HeroSection() {
    const t = useTranslations('Hero');
    const { scrollY } = useScroll();
    
    // Parallax effect for the background
    const bgY = useTransform(scrollY, [0, 800], [0, 300]);
    const textY = useTransform(scrollY, [0, 800], [0, -150]);
    const opacity = useTransform(scrollY, [0, 500], [1, 0]);

    return (
        <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-brand-deep">
            {/* Immersive Background Image */}
            <motion.div 
                style={{ y: bgY }}
                className="absolute inset-0 z-0"
            >
                {/* Intensified Brown Overlays */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-deep/80 via-brand-espresso/40 to-brand-deep/80 z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-transparent to-brand-deep/30 z-10" />
                
                <img 
                    src="/hero-bg.png" 
                    alt="Ihtiyajok Luxury Modest Wear" 
                    className="w-full h-full object-cover object-center scale-110 saturate-[0.8] contrast-[1.1]"
                />
            </motion.div>

            {/* Centered Editorial Content */}
            <motion.div 
                style={{ y: textY, opacity }}
                className="relative z-20 w-full max-w-5xl mx-auto px-6 text-center"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-12"
                >
                    <span className="text-[10px] md:text-xs uppercase tracking-[0.8em] text-brand-accent font-bold">
                        Ihtiyajok
                    </span>
                </motion.div>

                <motion.h1 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                    className="text-7xl md:text-[11rem] font-serif text-brand-bg leading-[0.8] mb-16 tracking-tighter"
                >
                    {t('title').split(' ')[0]} <br/>
                    <span className="italic font-extralight text-brand-accent/90">
                        {t('title').split(' ').slice(1).join(' ')}
                    </span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                >
                    <Link 
                        href="/collection" 
                        className="group relative inline-flex items-center gap-12 px-12 py-6 border border-brand-accent/30 backdrop-blur-sm text-brand-bg uppercase text-[10px] tracking-[0.5em] font-black hover:bg-brand-bg hover:text-brand-espresso transition-all duration-700 shadow-2xl"
                    >
                        <span>{t('discover')}</span>
                        <div className="relative w-12 h-[1px] bg-brand-accent/50 overflow-hidden">
                            <div className="absolute inset-0 bg-brand-espresso translate-x-[-105%] group-hover:translate-x-0 transition-transform duration-500" />
                        </div>
                    </Link>
                </motion.div>
            </motion.div>

            {/* Refined Scroll Discovery Indicator */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1.5 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6"
            >
                <span className="text-[8px] uppercase tracking-[0.8em] text-brand-accent/60 font-medium tracking-widest">Scroll</span>
                <div className="w-[1px] h-20 bg-gradient-to-b from-brand-accent/40 to-transparent relative overflow-hidden">
                        <motion.div 
                            animate={{ y: [0, 80] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                            className="absolute top-0 left-0 w-full h-1/2 bg-brand-bg"
                        />
                </div>
            </motion.div>
        </section>
    );
}
