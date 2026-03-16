"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/useCartStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useOrderStore } from '@/store/useOrderStore';

export default function CheckoutForm() {
    const [step, setStep] = useState(1);
    const [isMounted, setIsMounted] = useState(false);
    const { items, getTotalPrice, clearCart } = useCartStore();
    const { settings, fetchSettings } = useSettingsStore();
    const { addOrder } = useOrderStore();

    useEffect(() => {
        setIsMounted(true);
        fetchSettings();
    }, [fetchSettings]);

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        city: 'Tanger',
        address: '',
        notes: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    // Calculate Shipping
    const shippingCost = formData.city.toLowerCase() === 'tanger' ? settings.shippingTanger : settings.shippingNational;
    const subtotal = getTotalPrice();
    const total = subtotal + shippingCost;

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        if (step < 3) setStep(step + 1);
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);

        try {
            // Save to Firestore first
            const orderId = await addOrder({
                customer: {
                    name: `${formData.firstName} ${formData.lastName}`,
                    phone: formData.phone,
                    city: formData.city,
                    address: formData.address
                },
                items: items as any,
                total: subtotal,
                shipping: shippingCost
            });

            // Redirect to WhatsApp
            const orderItems = items.map(i => `${i.quantity}x ${i.title} (Taille: ${i.size})`).join('%0a');
            const message = `*COMMANDE #${orderId.slice(-6).toUpperCase()}*%0a%0a*Coordonnées:*%0aNom: ${formData.firstName} ${formData.lastName}%0aTéléphone: ${formData.phone}%0aEmail: ${formData.email}%0a%0a*Adresse de livraison:*%0aVille: ${formData.city}%0aAdresse: ${formData.address}%0a%0a*Articles:*%0a${orderItems}%0a%0a*Résumé:*%0aSous-total: ${subtotal} MAD%0aLivraison: ${shippingCost} MAD%0a*Total:* ${total} MAD`;

            const waNumber = settings.whatsappNumber;
            const waUrl = `https://wa.me/${waNumber}?text=${message}`;

            clearCart();
            window.location.href = waUrl;
        } catch (err) {
            console.error('Failed to submit order:', err);
            setIsSubmitting(false);
        }
    };

    if (!isMounted) return null;

    if (items.length === 0 && step === 1) {
        return (
            <div className="text-center py-24 flex flex-col items-center">
                <h2 className="font-serif text-3xl md:text-4xl text-black mb-4">Votre panier est vide</h2>
                <p className="font-sans text-gray-500 mb-10 text-sm">Découvrez notre collection pour ajouter des articles.</p>
                <a href="/collection" className="bg-black text-white px-10 py-4 font-sans uppercase tracking-[0.2em] text-xs transition-colors hover:bg-gray-800">Explorer la collection</a>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-24 relative">

            {/* Left Column: Form Steps */}
            <div className="w-full md:w-3/5">

                {/* Step Indicators */}
                <div className="flex gap-4 mb-16">
                    {['Contact', 'Livraison', 'Vérification'].map((s, idx) => (
                        <div key={s} className="flex-1 flex flex-col gap-3">
                            <div
                                className={`h-[2px] w-full transition-colors duration-500 ${step >= idx + 1 ? 'bg-black' : 'bg-gray-300'
                                    }`}
                            />
                            <span className={`text-[10px] font-sans tracking-widest uppercase ${step >= idx + 1 ? 'text-black' : 'text-gray-400'
                                }`}>{s}</span>
                        </div>
                    ))}
                </div>

                {/* Form Container */}
                <div className="relative min-h-[450px]">
                    <AnimatePresence mode="wait">
                        {/* STEP 1: CONTACT */}
                        {step === 1 && (
                            <motion.form
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                onSubmit={handleNext}
                                className="flex flex-col gap-6"
                            >
                                <h2 className="font-serif text-3xl text-black mb-4 uppercase">Coordonnées</h2>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-[10px] font-sans uppercase tracking-widest text-gray-500">Prénom</label>
                                        <input required type="text" value={formData.firstName} onChange={e => setFormData({ ...formData, firstName: e.target.value })} className="border-b border-gray-300 bg-transparent py-2.5 outline-none focus:border-black transition-colors font-sans text-black text-sm" />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-[10px] font-sans uppercase tracking-widest text-gray-500">Nom</label>
                                        <input required type="text" value={formData.lastName} onChange={e => setFormData({ ...formData, lastName: e.target.value })} className="border-b border-gray-300 bg-transparent py-2.5 outline-none focus:border-black transition-colors font-sans text-black text-sm" />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] font-sans uppercase tracking-widest text-gray-500">Adresse E-mail</label>
                                    <input required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="border-b border-gray-300 bg-transparent py-2.5 outline-none focus:border-black transition-colors font-sans text-black text-sm" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] font-sans uppercase tracking-widest text-gray-500">Téléphone (WhatsApp)</label>
                                    <input required type="tel" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="border-b border-gray-300 bg-transparent py-2.5 outline-none focus:border-black transition-colors font-sans text-black text-sm" />
                                </div>

                                <button type="submit" className="mt-8 bg-brand-text text-brand-bg py-5 font-sans uppercase tracking-[0.2em] text-xs hover:bg-brand-secondary transition-colors">
                                    Continuer vers Livraison
                                </button>
                            </motion.form>
                        )}

                        {/* STEP 2: DELIVERY */}
                        {step === 2 && (
                            <motion.form
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                onSubmit={handleNext}
                                className="flex flex-col gap-6"
                            >
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="font-serif text-3xl text-black uppercase">Livraison</h2>
                                    <button type="button" onClick={handleBack} className="text-gray-500 hover:text-black text-[10px] tracking-widest uppercase font-sans border-b border-gray-500 pb-0.5 transition-colors">
                                        Retour
                                    </button>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] font-sans uppercase tracking-widest text-gray-500">Ville / Région</label>
                                    <select required value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} className="border-b border-gray-300 bg-white py-2.5 outline-none focus:border-black transition-colors font-sans text-black text-sm rounded-none appearance-none cursor-pointer">
                                        <option value="Tanger">Tanger</option>
                                        <option value="Morocco">Reste du Maroc</option>
                                    </select>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] font-sans uppercase tracking-widest text-gray-500">Adresse de livraison complète</label>
                                    <input required type="text" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} className="border-b border-gray-300 bg-transparent py-2.5 outline-none focus:border-black transition-colors font-sans text-black text-sm" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] font-sans uppercase tracking-widest text-gray-500">Notes de commande (Optionnel)</label>
                                    <input type="text" value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} className="border-b border-gray-300 bg-transparent py-2.5 outline-none focus:border-black transition-colors font-sans text-black text-sm" />
                                </div>

                                <button type="submit" className="mt-8 bg-black text-white py-5 font-sans uppercase tracking-[0.2em] text-xs hover:bg-gray-800 transition-colors">
                                    Continuer vers Vérification
                                </button>
                            </motion.form>
                        )}

                        {/* STEP 3: REVIEW */}
                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                className="flex flex-col gap-6"
                            >
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="font-serif text-3xl text-black uppercase">Vérification Finale</h2>
                                    <button type="button" onClick={handleBack} className="text-gray-500 hover:text-black text-[10px] tracking-widest uppercase font-sans border-b border-gray-500 pb-0.5 transition-colors">
                                        Retour
                                    </button>
                                </div>

                                <div className="bg-gray-50 p-6 border border-gray-100 flex flex-col gap-8 mb-6">
                                    <div>
                                        <h3 className="text-[10px] tracking-widest uppercase text-gray-500 mb-2">Coordonnées</h3>
                                        <p className="font-sans text-sm text-black leading-relaxed">{formData.firstName} {formData.lastName}</p>
                                        <p className="font-sans text-sm text-black leading-relaxed">{formData.phone}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-[10px] tracking-widest uppercase text-gray-500 mb-2">Adresse de livraison</h3>
                                        <p className="font-sans text-sm text-black leading-relaxed max-w-sm">{formData.address}, {formData.city}</p>
                                    </div>
                                </div>

                                <button
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                    className="mt-4 bg-black text-white py-5 font-sans uppercase tracking-[0.1em] font-medium text-xs hover:bg-gray-800 transition-colors disabled:opacity-50 flex justify-center items-center gap-3"
                                >
                                    {isSubmitting ? (
                                        <span className="animate-pulse">Traitement en cours...</span>
                                    ) : (
                                        <>
                                            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
                                            Soumettre via WhatsApp
                                        </>
                                    )}
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="w-full md:w-2/5">
                <div className="sticky top-[120px] bg-gray-50 p-8 border border-gray-100">
                    <h2 className="font-serif text-2xl text-black mb-8 uppercase">Résumé de la Commande</h2>

                    <div className="flex flex-col gap-5 mb-8 max-h-[40vh] overflow-y-auto scrollbar-hide">
                        {items.map(item => (
                            <div key={item.id} className="flex gap-4">
                                <div className="w-16 h-20 bg-gray-200 flex-shrink-0">
                                    {item.image && <img src={item.image} alt={item.title} className="w-full h-full object-cover" />}
                                </div>
                                <div className="flex-1 flex flex-col justify-center">
                                    <h3 className="font-sans text-sm uppercase text-black">{item.title}</h3>
                                    <p className="font-sans text-[10px] tracking-widest uppercase text-gray-500 mt-1">Taille {item.size} × {item.quantity}</p>
                                </div>
                                <div className="flex items-center text-sm font-sans text-black">
                                    {item.price * item.quantity} MAD
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-between border-t border-gray-200 pt-6 mb-3">
                        <span className="font-sans text-[10px] tracking-widest uppercase text-gray-500">Sous-total</span>
                        <span className="font-sans text-sm text-black">{subtotal} MAD</span>
                    </div>
                    <div className="flex justify-between mb-6">
                        <span className="font-sans text-[10px] tracking-widest uppercase text-gray-500">Livraison ({formData.city})</span>
                        <span className="font-sans text-sm text-black">
                            {shippingCost === 0 ? 'Offerte' : `${shippingCost} MAD`}
                        </span>
                    </div>
                    <div className="flex justify-between border-t border-black pt-6">
                        <span className="font-serif text-xl text-black tracking-wide uppercase">Total à Payer</span>
                        <span className="font-sans text-lg text-black">{total} MAD</span>
                    </div>
                </div>
            </div>

        </div>
    );
}
