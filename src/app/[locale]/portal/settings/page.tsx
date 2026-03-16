"use client";
import { useEffect, useState } from 'react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { Check, Loader2 } from 'lucide-react';

export default function AdminSettings() {
    const { settings, loading, fetchSettings, updateSettings } = useSettingsStore();
    const [localSettings, setLocalSettings] = useState(settings);
    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, [fetchSettings]);

    useEffect(() => {
        setLocalSettings(settings);
    }, [settings]);

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await updateSettings(localSettings);
            setSaveSuccess(true);
            setTimeout(() => setSaveSuccess(false), 3000);
        } catch (err) {
            console.error('Failed to save settings:', err);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-serif text-brand-text mb-1">Store Settings</h1>
                <p className="text-sm text-neutral-500">Manage shipping rates and global configurations.</p>
            </div>

            <div className="bg-white border border-neutral-200 shadow-sm p-8 max-w-2xl">
                <h2 className="text-lg font-serif text-brand-text mb-6">Commercial Configuration</h2>

                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-widest text-neutral-500 font-sans">Tanger Delivery (MAD)</label>
                        <input
                            type="number"
                            value={localSettings.shippingTanger}
                            onChange={(e) => setLocalSettings({ ...localSettings, shippingTanger: Number(e.target.value) })}
                            className="w-full p-3 border border-neutral-200 outline-none focus:border-brand-text transition-colors text-sm font-sans"
                        />
                        <p className="text-[10px] text-neutral-400">Standard local delivery fee within Tanger.</p>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-widest text-neutral-500 font-sans">Rest of Morocco (MAD)</label>
                        <input
                            type="number"
                            value={localSettings.shippingNational}
                            onChange={(e) => setLocalSettings({ ...localSettings, shippingNational: Number(e.target.value) })}
                            className="w-full p-3 border border-neutral-200 outline-none focus:border-brand-text transition-colors text-sm font-sans"
                        />
                        <p className="text-[10px] text-neutral-400">National shipping via Amana or similar courier.</p>
                    </div>

                    <div className="flex flex-col gap-2 pt-4 border-t border-neutral-100">
                        <label className="text-xs uppercase tracking-widest text-neutral-500 font-sans">WhatsApp Notification Number</label>
                        <input
                            type="text"
                            value={localSettings.whatsappNumber}
                            onChange={(e) => setLocalSettings({ ...localSettings, whatsappNumber: e.target.value })}
                            className="w-full p-3 border border-neutral-200 outline-none focus:border-brand-text transition-colors text-sm font-sans"
                        />
                        <p className="text-[10px] text-neutral-400">The number that receives order redirection messages (e.g., 212771099404).</p>
                    </div>

                    <button 
                        onClick={handleSave}
                        disabled={isSaving || loading}
                        className="mt-4 bg-brand-text text-white py-4 text-xs font-sans uppercase tracking-[0.2em] hover:bg-brand-text/90 transition-all w-max px-8 flex items-center gap-2 disabled:opacity-50"
                    >
                        {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : saveSuccess ? <Check className="w-4 h-4" /> : null}
                        {isSaving ? 'Saving...' : saveSuccess ? 'Saved' : 'Save Settings'}
                    </button>
                </div>
            </div>
        </div>
    );
}
