import HeroSection from '@/components/home/HeroSection';
import ProductShowcase from '@/components/home/ProductShowcase';
import FabricStory from '@/components/home/FabricStory';
import InstagramFeed from '@/components/home/InstagramFeed';

export default function HomePage() {
    return (
        <div className="w-full overflow-hidden bg-brand-bg">
            <HeroSection />
            <ProductShowcase />
            <FabricStory />
            <InstagramFeed />
        </div>
    );
}
