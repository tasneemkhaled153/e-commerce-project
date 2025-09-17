import Link from 'next/link';

export default function HeroSection() {
  return (
    <div className="relative bg-gray-900 text-white">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ 
          backgroundImage: "url('/images/hero-bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Discover the Latest Trends
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Shop our collection of high-quality products at competitive prices. Find everything you need in one place.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/products" 
              className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-md font-medium text-lg transition-colors"
            >
              Shop Now
            </Link>
            <Link 
              href="/categories" 
              className="bg-white hover:bg-gray-100 text-gray-900 px-6 py-3 rounded-md font-medium text-lg transition-colors"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}