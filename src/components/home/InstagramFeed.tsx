"use client";
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

const INSTA_IMAGES = [
    '/products/abaya-salat-1.jpeg',
    '/products/jellaba-rbati-1.jpeg',
    '/products/jellaba-velours-1.jpeg',
    '/products/kimono-velours-1.jpeg',
];

export default function InstagramFeed() {
    const t = useTranslations('Home.InstagramFeed');

    return (
        <section className="py-32 bg-brand-espresso px-6 md:px-12 relative overflow-hidden">
            {/* Decorative Gold Accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-accent/30 to-transparent" />

            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-serif text-brand-bg mb-6 tracking-tighter uppercase">
                            {t('title')}
                        </h2>
                        <a href="https://instagram.com/ihtiyajok" target="_blank" rel="noopener noreferrer" className="text-brand-accent font-sans tracking-[0.3em] uppercase text-[10px] hover:text-white transition-colors block italic font-bold">
                            @ihtiyajok
                        </a>
                    </div>
                    <a href="https://instagram.com/ihtiyajok" target="_blank" rel="noopener noreferrer" className="inline-block border-b border-brand-accent/50 pb-2 text-[10px] md:text-xs font-sans tracking-[0.4em] uppercase text-brand-bg hover:text-brand-accent transition-all duration-500 mt-6 md:mt-0">
                        {t('followUs')}
                    </a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
                    {INSTA_IMAGES.map((post, i) => (
                        <motion.a 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            href="https://instagram.com/ihtiyajok" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            key={i} 
                            className="group relative block w-full aspect-square overflow-hidden bg-brand-deep border border-brand-accent/10 shadow-2xl"
                        >
                            <img
                                src={post}
                                alt={`Ihtiyajok Style ${i + 1}`}
                                className="w-full h-full object-contain transition-transform duration-1000 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100 p-4"
                            />
                            <div className="absolute inset-0 bg-brand-deep/0 group-hover:bg-brand-deep/60 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100 backdrop-blur-[2px]">
                                <span className="text-brand-accent text-[9px] tracking-[0.5em] uppercase font-bold border border-brand-accent/30 px-6 py-3">View Perspective</span>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
