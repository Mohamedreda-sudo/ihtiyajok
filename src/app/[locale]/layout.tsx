import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Inter, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-playfair" });

import SmoothScroll from "@/components/ui/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";

export const metadata = {
    title: "Ihtiyajok — Luxurious Modest Wear",
    description: "Elegant and modern modest fashion for the sophisticated woman.",
};

type Props = {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
};

export default async function RootLayout({ children, params }: Props) {
    const { locale } = await params;

    if (!routing.locales.includes(locale as any)) {
        notFound();
    }

    const messages = await getMessages();

    return (
        <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
            <body className={`${inter.variable} ${playfair.variable} antialiased selection:bg-brand-text selection:text-brand-bg`} suppressHydrationWarning>
                <NextIntlClientProvider messages={messages}>
                    <SmoothScroll>
                        <Header />
                        <CartDrawer />
                        <div className="flex flex-col min-h-screen">
                            <main className="flex-grow">{children}</main>
                            <Footer />
                        </div>
                    </SmoothScroll>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
