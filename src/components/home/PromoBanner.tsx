import Link from 'next/link';

export default function PromoBanner() {
  return (
    <div className="bg-primary py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-white mb-6 md:mb-0">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Special Offer</h2>
            <p className="text-lg opacity-90 mb-4">Get 20% off on your first purchase</p>
            <Link 
              href="/products" 
              className="inline-block bg-white text-primary hover:bg-gray-100 px-6 py-2 rounded-md font-medium transition-colors"
            >
              Shop Now
            </Link>
          </div>
          <div className="w-full md:w-auto">
            <div className="bg-white bg-opacity-10 rounded-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-4">Subscribe to our newsletter</h3>
              <p className="mb-4 opacity-90">Stay updated with our latest offers and products</p>
              <form className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="px-4 py-2 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary focus:ring-white"
                />
                <button 
                  type="submit" 
                  className="bg-white text-primary hover:bg-gray-100 px-4 py-2 rounded-md font-medium transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}