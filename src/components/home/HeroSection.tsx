import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-[500px] flex items-center justify-center bg-gradient-to-br from-primary via-pink-500 to-purple-600 overflow-hidden">
      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="w-full h-full bg-gradient-to-br from-primary/80 via-pink-500/60 to-purple-600/80 opacity-80 animate-gradientMove"></div>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      </div>
      {/* Glassmorphism Card */}
      <div className="relative z-10 max-w-2xl mx-auto px-8 py-16 rounded-3xl bg-white/10 backdrop-blur-lg shadow-2xl border border-white/20">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-white drop-shadow-lg animate-fadeIn">
          Discover the Latest Trends
        </h1>
        <p className="text-lg md:text-xl mb-8 text-white/90 animate-fadeIn delay-100">
          Shop our collection of high-quality products at competitive prices. Find everything you need in one place.
        </p>
        <div className="flex flex-wrap gap-4 animate-fadeIn delay-200">
          <Link 
            href="/products" 
            className="bg-white/90 hover:bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-primary"
          >
            Shop Now
          </Link>
          <Link 
            href="/categories" 
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-purple-600 hover:to-pink-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            Browse Categories
          </Link>
        </div>
      </div>
      {/* Decorative Blobs */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-pink-400 opacity-30 rounded-full blur-3xl z-0 animate-blobMove"></div>
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-purple-500 opacity-30 rounded-full blur-3xl z-0 animate-blobMove2"></div>
    </section>
  );
}