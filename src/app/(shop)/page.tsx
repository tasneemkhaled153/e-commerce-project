import HeroSection from '@/components/home/HeroSection';
import FeaturedCategories from '@/components/home/FeaturedCategories';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import FeaturedBrands from '@/components/home/FeaturedBrands';
import PromoBanner from '@/components/home/PromoBanner';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeaturedCategories />
      <FeaturedProducts />
      <PromoBanner />
      <FeaturedBrands />
    </div>
  );
}