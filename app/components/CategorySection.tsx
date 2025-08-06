'use client';

import Link from 'next/link';

const categories = [
  {
    name: "Tobacco",
    description: "Premium tobacco leaves and products",
    productCount: 45,
    image: "https://readdy.ai/api/search-image?query=Beautiful%20tobacco%20plantation%20fields%20in%20Malawi%20with%20lush%20green%20tobacco%20plants%20growing%20under%20bright%20sunlight%2C%20farmers%20tending%20to%20crops%2C%20rolling%20hills%20landscape%2C%20agricultural%20abundance%20and%20natural%20farming%2C%20warm%20golden%20hour%20lighting&width=500&height=300&seq=tobacco-category&orientation=landscape",
    link: "/categories/tobacco"
  },
  {
    name: "Tea",
    description: "High-quality tea from mountain regions",
    productCount: 32,
    image: "https://readdy.ai/api/search-image?query=Lush%20green%20tea%20plantation%20on%20mountain%20slopes%20in%20Malawi%2C%20neat%20rows%20of%20tea%20bushes%2C%20workers%20picking%20tea%20leaves%2C%20misty%20mountain%20landscape%2C%20peaceful%20agricultural%20scene%20with%20natural%20beauty%2C%20soft%20morning%20light&width=500&height=300&seq=tea-category&orientation=landscape",
    link: "/categories/tea"
  },
  {
    name: "Coffee",
    description: "Arabica beans from highland farms",
    productCount: 28,
    image: "https://readdy.ai/api/search-image?query=Coffee%20plantation%20in%20Malawi%20highlands%20with%20coffee%20plants%20bearing%20red%20cherries%2C%20farmers%20harvesting%20coffee%2C%20mountain%20landscape%2C%20traditional%20farming%20methods%2C%20warm%20sunlight%20filtering%20through%20trees%2C%20natural%20agricultural%20beauty&width=500&height=300&seq=coffee-category&orientation=landscape",
    link: "/categories/coffee"
  },
  {
    name: "Nuts & Seeds",
    description: "Macadamia nuts, groundnuts, and more",
    productCount: 19,
    image: "https://readdy.ai/api/search-image?query=Macadamia%20nut%20trees%20and%20groundnut%20farms%20in%20Malawi%2C%20farmers%20harvesting%20nuts%2C%20agricultural%20landscape%20with%20fertile%20soil%2C%20traditional%20farming%2C%20bright%20natural%20lighting%2C%20abundant%20harvest%20scene&width=500&height=300&seq=nuts-category&orientation=landscape",
    link: "/categories/nuts"
  },
  {
    name: "Grains",
    description: "Maize, rice, and other cereals",
    productCount: 36,
    image: "https://readdy.ai/api/search-image?query=Golden%20maize%20corn%20fields%20ready%20for%20harvest%20in%20Malawi%2C%20farmers%20working%20in%20grain%20fields%2C%20vast%20agricultural%20landscape%2C%20traditional%20farming%2C%20bright%20sunny%20day%2C%20abundant%20crop%20yield%2C%20rural%20beauty&width=500&height=300&seq=grains-category&orientation=landscape",
    link: "/categories/grains"
  },
  {
    name: "Spices & Herbs",
    description: "Natural spices and medicinal herbs",
    productCount: 15,
    image: "https://readdy.ai/api/search-image?query=Herb%20and%20spice%20gardens%20in%20Malawi%20with%20various%20medicinal%20plants%20and%20aromatic%20herbs%20growing%2C%20farmers%20tending%20to%20spice%20crops%2C%20colorful%20natural%20landscape%2C%20traditional%20herbal%20farming%2C%20warm%20natural%20lighting&width=500&height=300&seq=spices-category&orientation=landscape",
    link: "/categories/spices"
  }
];

export default function CategorySection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Product Categories
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of agricultural categories featuring premium products 
            from trusted Malawi exporters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Link key={index} href={category.link} className="group cursor-pointer">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                    {category.productCount} products
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center text-green-600 group-hover:text-green-700 transition-colors">
                    <span className="font-medium">Explore Category</span>
                    <div className="w-4 h-4 flex items-center justify-center ml-2">
                      <i className="ri-arrow-right-line"></i>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}