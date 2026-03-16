export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-72 h-72 bg-pink-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-indigo-200 text-sm font-medium backdrop-blur-sm mb-6">
              ✨ New Season Collection 2024
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Discover Your
              <span className="block bg-gradient-to-r from-pink-400 to-indigo-400 bg-clip-text text-transparent">
                Perfect Style
              </span>
            </h1>
            <p className="mt-6 text-lg text-indigo-100 max-w-xl mx-auto lg:mx-0">
              Explore our curated collection of premium clothing and footwear. 
              Elevate your wardrobe with timeless pieces crafted for modern elegance.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#products"
                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-white text-indigo-900 font-semibold hover:bg-indigo-50 transition-all hover:shadow-lg hover:shadow-white/25"
              >
                Shop Now
                <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#featured"
                className="inline-flex items-center justify-center px-8 py-3 rounded-full border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all"
              >
                View Lookbook
              </a>
            </div>
          </div>
          
          <div className="hidden lg:block relative">
            <div className="relative w-full h-96">
              <div className="absolute top-0 right-0 w-64 h-80 bg-gradient-to-br from-pink-400/20 to-purple-400/20 rounded-3xl transform rotate-6 backdrop-blur-sm border border-white/10"></div>
              <div className="absolute bottom-0 left-0 w-64 h-80 bg-gradient-to-br from-indigo-400/20 to-blue-400/20 rounded-3xl transform -rotate-6 backdrop-blur-sm border border-white/10"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">👗👟</div>
                  <p className="text-white/80 text-lg">500+ Products</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/10">
          {[
            { value: '50K+', label: 'Happy Customers' },
            { value: '500+', label: 'Products' },
            { value: '24/7', label: 'Support' },
            { value: '100%', label: 'Authentic' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-indigo-200 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
