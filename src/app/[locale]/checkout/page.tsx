import CheckoutForm from '@/components/checkout/CheckoutForm';

export default function CheckoutPage() {
    return (
        <div className="pt-32 pb-24 min-h-screen bg-brand-bg">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl md:text-5xl font-serif text-brand-text tracking-wide mb-12 text-center md:text-left">Checkout</h1>
                <CheckoutForm />
            </div>
        </div>
    );
}
