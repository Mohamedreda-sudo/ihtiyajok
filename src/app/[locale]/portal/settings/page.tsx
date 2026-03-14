export default function AdminSettings() {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-serif text-brand-text mb-1">Store Settings</h1>
                <p className="text-sm text-neutral-500">Manage shipping rates and global configurations.</p>
            </div>

            <div className="bg-white border border-neutral-200 shadow-sm p-8 max-w-2xl">
                <h2 className="text-lg font-serif text-brand-text mb-6">Shipping Rates (Livraison)</h2>

                <form className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-widest text-neutral-500 font-sans">Tanger Delivery (MAD)</label>
                        <input
                            type="number"
                            defaultValue={30}
                            className="w-full p-3 border border-neutral-200 outline-none focus:border-brand-text transition-colors text-sm font-sans"
                        />
                        <p className="text-[10px] text-neutral-400">Standard local delivery fee within Tanger.</p>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-widest text-neutral-500 font-sans">Rest of Morocco (MAD)</label>
                        <input
                            type="number"
                            defaultValue={50}
                            className="w-full p-3 border border-neutral-200 outline-none focus:border-brand-text transition-colors text-sm font-sans"
                        />
                        <p className="text-[10px] text-neutral-400">National shipping via Amana or similar courier.</p>
                    </div>

                    <div className="flex flex-col gap-2 pt-4 border-t border-neutral-100">
                        <label className="text-xs uppercase tracking-widest text-neutral-500 font-sans">WhatsApp Notification Number</label>
                        <input
                            type="text"
                            defaultValue="212600000000"
                            className="w-full p-3 border border-neutral-200 outline-none focus:border-brand-text transition-colors text-sm font-sans"
                        />
                        <p className="text-[10px] text-neutral-400">The number that receives order redirection messages.</p>
                    </div>

                    <button type="button" className="mt-4 bg-brand-text text-white py-4 text-xs font-sans uppercase tracking-[0.2em] hover:bg-brand-text/90 transition-colors w-max px-8">
                        Save Settings
                    </button>
                </form>
            </div>
        </div>
    );
}
