"use client";
import { Link, usePathname } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

export default function Footer() {
    const pathname = usePathname();
    const t = useTranslations('Footer');
    if (pathname.includes('/portal')) return null;

    return (
        <footer className="bg-brand-deep pt-32 pb-12 px-8 border-t border-brand-accent/20 relative overflow-hidden">
            {/* Subtle Gradient Shadow */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

            <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-20 mb-24 relative z-10">
                <div className="col-span-1 md:col-span-2 space-y-12">
                    <h2 className="text-3xl font-serif text-brand-bg tracking-tighter uppercase italic">
                        Ihtiyajok<span className="not-italic text-brand-accent tracking-[0.1em] ml-4 font-sans font-black text-[10px] block mt-2 opacity-80">{t('explore')}</span>
                    </h2>
                    <p className="text-[10px] md:text-xs font-sans text-brand-bg/40 max-w-sm leading-relaxed tracking-[0.2em] font-light uppercase">
                        {t('description')}
                    </p>
                </div>

                <div>
                    <h3 className="text-[9px] tracking-[0.6em] uppercase font-bold mb-10 text-brand-accent/60">{t('explore')}</h3>
                    <ul className="space-y-6">
                        <li><Link href="/collection" className="text-[10px] uppercase tracking-[0.4em] font-sans text-brand-bg/70 hover:text-brand-accent transition-all duration-500">{t('collection')}</Link></li>
                        <li><Link href="/about" className="text-[10px] uppercase tracking-[0.4em] font-sans text-brand-bg/70 hover:text-brand-accent transition-all duration-500">{t('about')}</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-[9px] tracking-[0.6em] uppercase font-bold mb-10 text-brand-accent/60">{t('support')}</h3>
                    <ul className="space-y-6">
                        <li><Link href="/contact" className="text-[10px] uppercase tracking-[0.4em] font-sans text-brand-bg/70 hover:text-brand-accent transition-all duration-500">{t('contact')}</Link></li>
                        <li><a href="https://wa.me/c/212708600262" target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase tracking-[0.4em] font-sans text-brand-bg/70 hover:text-brand-accent transition-all duration-500">WhatsApp Catalog</a></li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center pt-12 border-t border-brand-accent/10 relative z-10">
                <p className="text-[9px] font-sans tracking-[0.4em] uppercase text-brand-bg/30 mb-8 md:mb-0">
                    &copy; {new Date().getFullYear()} <Link href="/portal" className="hover:text-brand-accent transition-colors">IHTIYAJOK.</Link> {t('rights')}
                </p>
                <div className="flex gap-12">
                    <a href="https://instagram.com/ihtiyajok" target="_blank" rel="noopener noreferrer" className="text-[9px] font-sans tracking-[0.5em] uppercase text-brand-bg/50 hover:text-brand-accent transition-all duration-500">Instagram</a>
                    <a href="#" className="text-[9px] font-sans tracking-[0.5em] uppercase text-brand-bg/50 hover:text-brand-accent transition-all duration-500">TikTok</a>
                </div>
            </div>
        </footer>
    );
}
