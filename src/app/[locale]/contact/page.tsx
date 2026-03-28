"use client";
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useSettingsStore } from '@/store/useSettingsStore';

export default function ContactPage() {
    const t = useTranslations('Contact');
    const { settings, fetchSettings } = useSettingsStore();
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    useEffect(() => {
        fetchSettings();
    }, [fetchSettings]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const waNumber = settings.whatsappNumber;
        const text = `${t('waNew')}%0a%0a${t('waName')} ${formData.name}%0a${t('waEmail')} ${formData.email}%0a${t('waMessage')}%0a${formData.message}`;
        window.open(`https://wa.me/${waNumber}?text=${text}`, '_blank');
        setFormData({ name: '', email: '', message: '' });
    };
    return (
        <div className="pt-48 pb-32 min-h-screen bg-brand-deep px-6 relative overflow-hidden flex items-center justify-center">
            {/* Elegant Background Accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            
            <div className="container mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-20 items-center relative z-10">
                <div className="text-left space-y-12">
                     <span className="text-[10px] uppercase tracking-[0.8em] text-brand-accent font-bold block">
                        {t('directInquiry')}
                    </span>
                    <h1 className="text-5xl md:text-8xl font-serif text-brand-bg tracking-tighter leading-[0.85] italic">
                        {t('title')}
                    </h1>
                    <p className="font-sans text-brand-bg/50 text-xs md:text-sm leading-relaxed uppercase tracking-[0.2em] font-light max-w-sm">
                        {t('desc')}
                    </p>
                    <div className="pt-8 border-t border-brand-accent/10">
                         <p className="text-[10px] uppercase tracking-[0.4em] text-brand-accent font-bold mb-4">Concierge Hours</p>
                         <p className="text-xs text-brand-bg/40 font-sans tracking-[0.1em] mb-8">Mon - Sat: 09:00 - 20:00 (GMT+1)</p>
                         
                         <p className="text-[10px] uppercase tracking-[0.4em] text-brand-accent font-bold mb-4">WhatsApp Catalog</p>
                         <p className="text-xs text-brand-bg/40 font-sans tracking-[0.1em] mb-6">Follow this link to view our catalog on WhatsApp:</p>
                         <a href="https://wa.me/c/212708600262" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 border border-brand-accent/30 text-[10px] uppercase tracking-[0.4em] text-brand-bg font-bold hover:bg-brand-accent hover:text-brand-deep transition-all duration-500">
                             Open Catalog
                         </a>
                    </div>
                </div>

                <div className="p-10 md:p-16 bg-brand-espresso/30 backdrop-blur-3xl border border-brand-accent/10 shadow-2xl">
                    <form className="flex flex-col gap-10" onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-3">
                            <label className="text-[9px] uppercase tracking-[0.6em] text-brand-accent font-bold">{t('name')}</label>
                            <input 
                                type="text" 
                                value={formData.name} 
                                onChange={e => setFormData({ ...formData, name: e.target.value })} 
                                className="bg-transparent border-b border-brand-accent/20 py-4 outline-none focus:border-brand-bg transition-all duration-500 font-sans text-brand-bg text-sm placeholder:text-brand-bg/10" 
                                placeholder="Signature Name"
                                required 
                            />
                        </div>
                        <div className="flex flex-col gap-3">
                            <label className="text-[9px] uppercase tracking-[0.6em] text-brand-accent font-bold">{t('email')}</label>
                            <input 
                                type="email" 
                                value={formData.email} 
                                onChange={e => setFormData({ ...formData, email: e.target.value })} 
                                className="bg-transparent border-b border-brand-accent/20 py-4 outline-none focus:border-brand-bg transition-all duration-500 font-sans text-brand-bg text-sm placeholder:text-brand-bg/10" 
                                placeholder="Contact@Luxury.com"
                                required 
                            />
                        </div>
                        <div className="flex flex-col gap-3">
                            <label className="text-[9px] uppercase tracking-[0.6em] text-brand-accent font-bold">{t('message')}</label>
                            <textarea 
                                rows={4} 
                                value={formData.message} 
                                onChange={e => setFormData({ ...formData, message: e.target.value })} 
                                className="bg-transparent border-b border-brand-accent/20 py-4 outline-none focus:border-brand-bg transition-all duration-500 font-sans text-brand-bg text-sm resize-none placeholder:text-brand-bg/10" 
                                placeholder="The detail of your inquiry..."
                                required 
                            />
                        </div>
                        <button type="submit" className="group relative mt-10 bg-brand-bg text-brand-espresso py-6 font-sans uppercase tracking-[0.5em] text-[10px] font-black hover:bg-brand-accent hover:text-brand-bg transition-all duration-700 shadow-xl">
                            {t('send')}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
