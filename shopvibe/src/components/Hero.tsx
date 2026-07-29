'use client';

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Hero Text */}
        <div className="hero-text">
          <h1 className="text-4xl lg:text-5xl font-bold font-rubik mb-4 leading-tight">
            Discover Your Next Favorite
          </h1>
          <p className="text-lg mb-8 opacity-95">
            Explore thousands of products handpicked just for you. Fast shipping, great prices, and amazing quality.
          </p>
          <button className="bg-[#0369A1] text-white px-8 py-4 text-lg border-0 rounded-lg cursor-pointer transition-all duration-200 font-semibold hover:bg-[#0284C7] hover:translate-y-[-3px] shadow-lg hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-[#15803D] focus:ring-offset-2">
            Shop Now
          </button>
        </div>

        {/* Hero Image - Product Showcase Grid */}
        <div className="hero-image flex justify-center items-center">
          <div className="grid grid-cols-2 gap-4 perspective">
            <div className="bg-white bg-opacity-10 rounded-xl p-8 backdrop-blur-sm flex items-center justify-center min-h-[150px] text-5xl transition-all duration-250 cursor-pointer hover:bg-opacity-15 hover:translate-y-[-5px]">
              👗
            </div>
            <div className="bg-white bg-opacity-10 rounded-xl p-8 backdrop-blur-sm flex items-center justify-center min-h-[150px] text-5xl transition-all duration-250 cursor-pointer hover:bg-opacity-15 hover:translate-y-[-5px]">
              👟
            </div>
            <div className="bg-white bg-opacity-10 rounded-xl p-8 backdrop-blur-sm flex items-center justify-center min-h-[150px] text-5xl transition-all duration-250 cursor-pointer hover:bg-opacity-15 hover:translate-y-[-5px]">
              ⌚
            </div>
            <div className="bg-white bg-opacity-10 rounded-xl p-8 backdrop-blur-sm flex items-center justify-center min-h-[150px] text-5xl transition-all duration-250 cursor-pointer hover:bg-opacity-15 hover:translate-y-[-5px]">
              💼
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
