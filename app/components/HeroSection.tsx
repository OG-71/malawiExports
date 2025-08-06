'use client';

import Link from 'next/link';

export default function HeroSection() {
  return (
    <section 
      className="relative min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=Beautiful%20rolling%20green%20hills%20and%20agricultural%20fields%20in%20Malawi%20Africa%20with%20farmers%20working%20in%20tobacco%20and%20tea%20plantations%20under%20bright%20blue%20sky%2C%20aerial%20view%20of%20fertile%20farmland%20with%20traditional%20farming%2C%20warm%20golden%20lighting%2C%20peaceful%20rural%20landscape%20showcasing%20agricultural%20abundance%20and%20natural%20beauty&width=1920&height=1080&seq=hero-malawi-farms&orientation=landscape')`
      }}
    >
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="w-full max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Export Malawi's Finest Agricultural Produce to the World
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            Connect directly with premium tobacco, tea, coffee, nuts, and grain suppliers. 
            Secure transactions with full insurance coverage and quality guarantees.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/products" className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors cursor-pointer text-center whitespace-nowrap">
              Browse Products
            </Link>
            <Link href="/become-seller" className="bg-white/10 backdrop-blur text-white px-8 py-4 rounded-lg text-lg font-semibold border border-white/30 hover:bg-white/20 transition-colors cursor-pointer text-center whitespace-nowrap">
              Become a Seller
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-8 flex items-center justify-center cursor-pointer">
          <i className="ri-arrow-down-line text-2xl text-white/80"></i>
        </div>
      </div>
    </section>
  );
}