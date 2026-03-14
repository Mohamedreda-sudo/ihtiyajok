"use client";
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { useRef } from 'react';

export default function FabricStory() {
    const t = useTranslations('Home.FabricStory');
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const textX = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const imageScale = useTransform(scrollYProgress, [0, 1], [0.8, 1.1]);

    return (
        <section ref={containerRef} className="relative w-full pt-24 md:pt-32 pb-48 md:pb-72 bg-brand-espresso overflow-hidden border-b border-brand-accent/10">
            {/* Background Moving Typography - More subtle brown */}
            <motion.div 
                style={{ x: textX }}
                className="absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap opacity-[0.05] select-none pointer-events-none"
            >
                <span className="text-[20rem] md:text-[35rem] font-serif uppercase tracking-tighter text-brand-bg">
                    Ihtiyajok Essence
                </span>
            </motion.div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-16 md:gap-32">
                    
                    {/* Floating Asymmetric Image */}
                    <motion.div 
                        style={{ scale: imageScale }}
                        className="w-full md:w-1/2 relative group"
                    >
                        <div className="absolute -inset-6 border border-brand-accent/20 m-2 transition-transform duration-700 group-hover:translate-x-3 group-hover:translate-y-3" />
                        <div className="relative aspect-[4/5] overflow-hidden bg-brand-mocha/10 shadow-3xl">
                            <img
                                src="/our-story.png"
                                alt="Ihtiyajok Story"
                                className="w-full h-full object-cover grayscale-[0.2] contrast-[1.05]"
                            />
                        </div>
                        {/* Decorative Badge - Solid Espresso */}
                        <div className="absolute -bottom-12 -right-12 hidden md:flex w-44 h-44 rounded-full bg-brand-bg text-brand-espresso items-center justify-center p-10 text-center border-8 border-brand-espresso shadow-2xl">
                            <span className="font-serif italic text-xs leading-relaxed uppercase tracking-[0.2em] font-black uppercase">Masterfully <br/>Crafted <br/> Essentials</span>
                        </div>
                    </motion.div>

                    {/* Content Section */}
                    <div className="w-full md:w-1/2 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut" }}
                        >
                            <h2 className="text-[10px] uppercase tracking-[0.6em] text-brand-accent mb-8 font-bold">
                                {t('ourStory')}
                            </h2>
                            <h3 className="text-5xl md:text-7xl font-serif text-brand-bg mb-10 leading-[0.9] tracking-tighter">
                                {t('title')}
                            </h3>
                            <div className="w-24 h-[1px] bg-brand-accent/40 mb-10" />
                            <p className="text-sm md:text-xl font-sans text-brand-bg/70 leading-relaxed font-light italic mb-14 max-w-lg">
                                {t('description')}
                            </p>
                            
                            <Link
                                href="/about"
                                className="group relative inline-flex items-center gap-8 text-[11px] uppercase tracking-[0.5em] text-brand-bg font-black"
                            >
                                <span className="group-hover:text-brand-accent transition-colors">Our Heritage</span>
                                <div className="relative w-20 h-[1.5px] bg-brand-accent/30 overflow-hidden">
                                     <div className="absolute inset-0 bg-brand-bg translate-x-[-105%] group-hover:translate-x-0 transition-transform duration-500" />
                                </div>
                            </Link>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
