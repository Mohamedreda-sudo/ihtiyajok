import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

export default function AboutPage() {
    const t = useTranslations('About');
    return (
        <div className="pt-48 pb-32 min-h-screen bg-brand-deep px-6 flex items-center justify-center relative overflow-hidden">
            {/* Elegant Background Glow */}
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-[120px] -translate-x-1/3 -translate-y-1/3" />
            
            <div className="max-w-4xl mx-auto text-center border border-brand-accent/20 p-12 md:p-32 bg-brand-espresso/40 backdrop-blur-3xl shadow-2xl relative z-10">
                <span className="text-[10px] uppercase tracking-[0.8em] text-brand-accent font-bold mb-10 block">
                    Our Heritage
                </span>
                
                <h1 className="text-5xl md:text-8xl font-serif text-brand-bg mb-12 tracking-tighter leading-tight italic">
                    {t('title')}
                </h1>

                <div className="w-24 h-[1px] bg-brand-accent/40 mx-auto mb-16"></div>

                <div className="space-y-10 max-w-2xl mx-auto">
                    <p className="font-sans text-brand-bg/60 leading-relaxed text-sm md:text-lg font-light tracking-wide">
                        {t('p1')}
                    </p>

                    <p className="font-sans text-brand-bg/60 leading-relaxed text-sm md:text-lg font-light tracking-wide">
                        {t('p2')}
                    </p>
                </div>

                <div className="py-20">
                    <p className="font-serif text-2xl md:text-4xl text-brand-accent/90 italic tracking-tighter leading-tight max-w-xl mx-auto">
                        {t('quote')}
                    </p>
                </div>

                <Link
                    href="/collection"
                    className="inline-flex items-center gap-10 text-[10px] uppercase tracking-[0.6em] text-brand-bg font-black group"
                >
                    <span className="group-hover:text-brand-accent transition-colors">{t('discover')}</span>
                    <div className="relative w-16 h-[1px] bg-brand-accent/30 overflow-hidden">
                        <div className="absolute inset-0 bg-brand-bg translate-x-[-105%] group-hover:translate-x-0 transition-transform duration-700" />
                    </div>
                </Link>
            </div>
        </div>
    );
}
