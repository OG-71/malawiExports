
'use client';

import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from './components/HeroSection';
import FeaturedProducts from './components/FeaturedProducts';
import CategorySection from './components/CategorySection';
import WhyChooseUs from './components/WhyChooseUs';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturedProducts />
      <CategorySection />
      <WhyChooseUs />
      <Footer />
    </div>
  );
}
