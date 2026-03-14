"use client";
import { useParams } from 'next/navigation';
import { useState, useEffect, useMemo, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ClientDetails from '@/components/product/ClientDetails';
import { useProductStore } from '@/store/useProductStore';

export default function ProductPage() {
    const params = useParams();
    const slug = params?.slug as string;
    const products = useProductStore((s) => s.products);
    const fetchProducts = useProductStore((s) => s.fetchProducts);

    const displayProduct = useMemo(() => {
        return products.find((p) => p.slug === slug) || products[0];
    }, [products, slug]);

    const [currentImage, setCurrentImage] = useState(0);
    const [isMounted, setIsMounted] = useState(false);
    const [touchStart, setTouchStart] = useState<number | null>(null);
    const [touchEnd, setTouchEnd] = useState<number | null>(null);

    useEffect(() => {
        setIsMounted(true);
        fetchProducts();
    }, [fetchProducts]);

    // Reset current image when product changes
    useEffect(() => {
        setCurrentImage(0);
    }, [displayProduct?.id]);

    if (!isMounted) {
        return (
            <div className="pt-40 min-h-screen bg-white flex items-center justify-center">
                <div className="animate-pulse text-neutral-400 font-sans text-sm uppercase tracking-widest">Loading...</div>
            </div>
        );
    }

    if (!displayProduct) {
        return (
            <div className="pt-40 min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-serif text-brand-text mb-2">Product Not Found</h1>
                    <p className="text-neutral-500 text-sm">This product may have been removed.</p>
                </div>
            </div>
        );
    }

    const images = displayProduct.images.length > 0 ? displayProduct.images : ['/product-1.jpeg'];

    const nextImage = () => setCurrentImage((prev) => Math.min(prev + 1, images.length - 1));
    const prevImage = () => setCurrentImage((prev) => Math.max(prev - 1, 0));

    // Swipe handlers
    const minSwipeDistance = 50;

    const onTouchStart = (e: React.TouchEvent) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e: React.TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        if (Math.abs(distance) < minSwipeDistance) return;
        if (distance > 0) {
            nextImage(); // swiped left → next
        } else {
            prevImage(); // swiped right → prev
        }
    };

    return (
        <div className="pt-48 md:pt-44 min-h-screen bg-brand-bg">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row gap-8 lg:gap-16">

                    {/* Left Column: Swipable Image Gallery */}
                    <div className="w-full md:w-3/5 lg:w-2/3">
                        <div
                            className="relative overflow-hidden bg-brand-accent/5 select-none border border-brand-accent/10 shadow-sm"
                            onTouchStart={onTouchStart}
                            onTouchMove={onTouchMove}
                            onTouchEnd={onTouchEnd}
                        >
                            {/* Main Image */}
                            <div className="relative w-full flex items-center justify-center p-4" style={{ minHeight: '50vh', maxHeight: '80vh' }}>
                                <img
                                    key={currentImage}
                                    src={images[currentImage]}
                                    alt={`${displayProduct.title} - View ${currentImage + 1}`}
                                    className="max-w-full max-h-[80vh] object-contain animate-fadeIn shadow-lg"
                                    draggable={false}
                                />

                                {/* Arrow Navigation */}
                                {images.length > 1 && (
                                    <>
                                        {currentImage > 0 && (
                                            <button
                                                onClick={prevImage}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-brand-bg/90 backdrop-blur-md flex items-center justify-center shadow-md hover:bg-brand-accent hover:text-brand-bg transition-all duration-300 rounded-full border border-brand-accent/10"
                                            >
                                                <ChevronLeft className="w-6 h-6" />
                                            </button>
                                        )}
                                        {currentImage < images.length - 1 && (
                                            <button
                                                onClick={nextImage}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-brand-bg/90 backdrop-blur-md flex items-center justify-center shadow-md hover:bg-brand-accent hover:text-brand-bg transition-all duration-300 rounded-full border border-brand-accent/10"
                                            >
                                                <ChevronRight className="w-6 h-6" />
                                            </button>
                                        )}
                                    </>
                                )}

                                {/* Image counter */}
                                {images.length > 1 && (
                                    <div className="absolute top-4 right-4 bg-brand-secondary/80 backdrop-blur-sm text-brand-bg text-[10px] px-3 py-1.5 font-sans tracking-[0.2em] font-light">
                                        {currentImage + 1} / {images.length}
                                    </div>
                                )}
                            </div>

                            {/* Dot Indicators */}
                            {images.length > 1 && (
                                <div className="flex justify-center gap-3 py-6">
                                    {images.map((_, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setCurrentImage(idx)}
                                            className={`h-1 transition-all duration-500 rounded-full ${
                                                idx === currentImage ? 'bg-brand-text w-12' : 'bg-brand-accent/20 w-3 hover:bg-brand-accent/40'
                                            }`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Thumbnail Strip */}
                        {images.length > 1 && (
                            <div className="flex gap-4 mt-6 overflow-x-auto scrollbar-hide pb-4 px-2">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentImage(idx)}
                                        className={`shrink-0 w-20 h-24 md:w-24 md:h-32 overflow-hidden transition-all duration-500 border-2 ${
                                            idx === currentImage
                                                ? 'border-brand-accent opacity-100 scale-105 shadow-md'
                                                : 'border-transparent opacity-40 hover:opacity-80'
                                        }`}
                                    >
                                        <img src={img} alt="" className="w-full h-full object-cover" draggable={false} />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Column: Sticky Details */}
                    <div className="w-full md:w-2/5 lg:w-1/3 px-2 md:px-0">
                        <div className="md:sticky md:top-[120px] pb-24 pt-4 md:pt-0">
                            <ClientDetails product={displayProduct} />
                        </div>
                    </div>

                </div>
            </div>

            {/* Fade-in animation */}
            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }
            `}</style>
        </div>
    );
}
