"use client";
import { Link, usePathname } from '@/i18n/routing';
import { useLocale } from 'next-intl';

export default function LanguageSwitcher() {
    const locale = useLocale();
    const pathname = usePathname();

    return (
        <div className="flex items-center gap-3 text-[10px] md:text-xs font-sans uppercase tracking-[0.2em]">
            <Link
                href={pathname}
                locale="en"
                className={`transition-colors ${locale === 'en' ? 'font-bold opacity-100' : 'opacity-60 hover:opacity-100'}`}
            >
                EN
            </Link>
            <span className="opacity-30">|</span>
            <Link
                href={pathname}
                locale="fr"
                className={`transition-colors ${locale === 'fr' ? 'font-bold opacity-100' : 'opacity-60 hover:opacity-100'}`}
            >
                FR
            </Link>
            <span className="opacity-30">|</span>
            <Link
                href={pathname}
                locale="ar"
                className={`transition-colors ${locale === 'ar' ? 'font-bold opacity-100' : 'opacity-60 hover:opacity-100'}`}
            >
                AR
            </Link>
        </div>
    );
}
