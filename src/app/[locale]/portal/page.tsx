"use client";
import { useState } from 'react';
import { useRouter } from '@/i18n/routing';

export default function AdminLogin() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (email === 'Ihtiyajok' && password === 'RochdiChefrad') {
            router.push('/portal/dashboard');
        } else {
            setError('Identifiants incorrects');
        }
    };

    return (
        <div className="w-full max-w-sm p-10 bg-white border border-neutral-200 shadow-sm relative">
            <div className="text-center mb-8">
                <h1 className="font-serif text-2xl text-brand-text mb-2">Ihtiyajok Portal</h1>
                <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Authorized Access Only</p>
            </div>

            <form onSubmit={handleLogin} className="flex flex-col gap-5">
                {error && <p className="text-red-500 text-xs font-sans text-center">{error}</p>}
                <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-sans">Identifiant</label>
                    <input
                        type="text"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="w-full px-3 py-2 border border-neutral-300 rounded-none outline-none focus:border-brand-text transition-colors text-sm font-sans"
                        placeholder="Identifiant"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-sans">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-neutral-300 rounded-none outline-none focus:border-brand-text transition-colors text-sm font-sans"
                        placeholder="••••••••"
                    />
                </div>
                <button type="submit" className="mt-6 w-full bg-brand-text text-white py-3.5 text-xs font-sans uppercase tracking-[0.2em] hover:bg-brand-text/90 transition-colors">
                    Sign In
                </button>
            </form>
        </div>
    );
}
