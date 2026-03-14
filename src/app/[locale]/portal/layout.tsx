"use client";
import { Link, usePathname } from '@/i18n/routing';
import { Home, Package, ShoppingBag, Settings, LogOut } from 'lucide-react';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    // If it's the login page, don't show the sidebar
    // We check if it ends with exactly /portal to account for locale prefixes like /en/portal
    if (pathname === '/portal' || pathname.endsWith('/portal')) {
        return <div className="min-h-screen bg-neutral-50 flex items-center justify-center font-sans">{children}</div>;
    }

    return (
        <div className="flex h-screen bg-neutral-50 overflow-hidden font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-neutral-200 flex flex-col z-20">
                <div className="p-6 border-b border-neutral-200">
                    <Link href="/" target="_blank" className="hover:opacity-70 transition-opacity">
                        <h1 className="font-serif text-xl text-brand-text">Ihtiyajok</h1>
                        <p className="text-xs text-neutral-500 uppercase tracking-widest mt-1">View Store ↗</p>
                    </Link>
                </div>

                <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                    <NavItem href="/portal/dashboard" icon={<Home className="w-4 h-4" />} label="Dashboard" active={pathname === '/portal/dashboard'} />
                    <NavItem href="/portal/orders" icon={<ShoppingBag className="w-4 h-4" />} label="Orders" active={pathname.startsWith('/portal/orders')} />
                    <NavItem href="/portal/inventory" icon={<Package className="w-4 h-4" />} label="Inventory" active={pathname.startsWith('/portal/inventory')} />
                    <NavItem href="/portal/settings" icon={<Settings className="w-4 h-4" />} label="Settings" active={pathname.startsWith('/portal/settings')} />
                </nav>

                <div className="p-4 border-t border-neutral-200">
                    <div className="mb-4">
                        <LanguageSwitcher />
                    </div>
                    <button className="flex items-center gap-3 w-full px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-red-600 rounded-md transition-colors">
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-neutral-50 p-8 z-10">
                {children}
            </main>
        </div>
    );
}

function NavItem({ href, icon, label, active }: { href: string; icon: React.ReactNode; label: string; active: boolean }) {
    return (
        <Link
            href={href as any}
            className={`relative flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-all ${active ? 'bg-brand-text text-white font-medium shadow-md shadow-brand-text/20' : 'text-neutral-600 hover:bg-neutral-100 hover:text-brand-text'
                }`}
        >
            {icon}
            <span>{label}</span>
        </Link>
    );
}
