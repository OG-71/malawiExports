'use client';

import Link from 'next/link';
import { useState } from 'react';

const allProducts = [
  {
    id: 1,
    name: "Premium Malawi Tobacco Leaves",
    category: "Tobacco",
    price: "$45.00",
    unit: "per kg",
    rating: 4.8,
    reviews: 124,
    image: "https://readdy.ai/api/search-image?query=High%20quality%20dried%20tobacco%20leaves%20from%20Malawi%20arranged%20in%20neat%20bundles%2C%20golden%20brown%20color%2C%20premium%20grade%20tobacco%20with%20excellent%20texture%2C%20professional%20product%20photography%20on%20clean%20white%20background%2C%20commercial%20grade%20agricultural%20product&width=400&height=300&seq=tobacco-grid-1&orientation=landscape",
    seller: "Lilongwe Tobacco Co.",
    inStock: true,
    minOrder: "500 kg"
  },
  {
    id: 2,
    name: "Malawi Gold Tea Premium Grade",
    category: "Tea",
    price: "$28.50",
    unit: "per kg",
    rating: 4.9,
    reviews: 89,
    image: "https://readdy.ai/api/search-image?query=Premium%20black%20tea%20leaves%20from%20Malawi%20mountains%2C%20loose%20leaf%20tea%20with%20rich%20dark%20color%20and%20perfect%20texture%2C%20elegant%20presentation%20in%20professional%20product%20photography%2C%20clean%20white%20background%2C%20export%20quality%20tea&width=400&height=300&seq=tea-grid-1&orientation=landscape",
    seller: "Thyolo Tea Estates",
    inStock: true,
    minOrder: "200 kg"
  },
  {
    id: 3,
    name: "Arabica Coffee Beans Highland",
    category: "Coffee",
    price: "$18.75",
    unit: "per kg",
    rating: 4.7,
    reviews: 156,
    image: "https://readdy.ai/api/search-image?query=Premium%20Arabica%20coffee%20beans%20from%20Malawi%20highlands%2C%20rich%20brown%20roasted%20beans%20with%20perfect%20texture%20and%20shine%2C%20professional%20product%20photography%20on%20clean%20white%20background%2C%20export%20quality%20coffee%20beans&width=400&height=300&seq=coffee-grid-1&orientation=landscape",
    seller: "Misuku Coffee Farmers",
    inStock: true,
    minOrder: "100 kg"
  },
  {
    id: 4,
    name: "Macadamia Nuts Premium",
    category: "Nuts",
    price: "$42.00",
    unit: "per kg",
    rating: 4.8,
    reviews: 73,
    image: "https://readdy.ai/api/search-image?query=Premium%20macadamia%20nuts%20from%20Malawi%2C%20perfectly%20shelled%20white%20nuts%20with%20smooth%20texture%2C%20arranged%20beautifully%20for%20professional%20product%20photography%2C%20clean%20white%20background%2C%20export%20quality%20nuts&width=400&height=300&seq=nuts-grid-1&orientation=landscape",
    seller: "Blantyre Nut Company",
    inStock: true,
    minOrder: "250 kg"
  },
  {
    id: 5,
    name: "White Maize Premium Grade",
    category: "Grains",
    price: "$12.25",
    unit: "per kg",
    rating: 4.6,
    reviews: 98,
    image: "https://readdy.ai/api/search-image?query=Premium%20white%20maize%20corn%20kernels%20from%20Malawi%2C%20clean%20uniform%20grains%20with%20perfect%20texture%20and%20color%2C%20professional%20product%20photography%20on%20clean%20white%20background%2C%20export%20quality%20grain&width=400&height=300&seq=grain-grid-1&orientation=landscape",
    seller: "Central Region Grains",
    inStock: true,
    minOrder: "1000 kg"
  },
  {
    id: 6,
    name: "Groundnuts Export Quality",
    category: "Nuts",
    price: "$15.50",
    unit: "per kg",
    rating: 4.7,
    reviews: 112,
    image: "https://readdy.ai/api/search-image?query=Premium%20groundnuts%20peanuts%20from%20Malawi%2C%20shelled%20nuts%20with%20perfect%20texture%20and%20natural%20color%2C%20arranged%20for%20professional%20product%20photography%2C%20clean%20white%20background%2C%20export%20quality%20groundnuts&width=400&height=300&seq=groundnuts-grid-1&orientation=landscape",
    seller: "Northern Groundnut Co.",
    inStock: true,
    minOrder: "300 kg"
  },
  {
    id: 7,
    name: "Burley Tobacco Leaves",
    category: "Tobacco",
    price: "$38.50",
    unit: "per kg",
    rating: 4.6,
    reviews: 87,
    image: "https://readdy.ai/api/search-image?query=High%20quality%20burley%20tobacco%20leaves%20from%20Malawi%2C%20light%20brown%20color%20with%20excellent%20texture%2C%20professional%20product%20photography%20on%20clean%20white%20background%2C%20premium%20agricultural%20export%20product&width=400&height=300&seq=burley-grid-1&orientation=landscape",
    seller: "Kasungu Tobacco Ltd",
    inStock: true,
    minOrder: "400 kg"
  },
  {
    id: 8,
    name: "Green Tea Organic",
    category: "Tea",
    price: "$32.00",
    unit: "per kg",
    rating: 4.8,
    reviews: 64,
    image: "https://readdy.ai/api/search-image?query=Organic%20green%20tea%20leaves%20from%20Malawi%20mountains%2C%20fresh%20green%20color%20with%20delicate%20texture%2C%20professional%20product%20photography%20on%20clean%20white%20background%2C%20premium%20organic%20tea%20export%20quality&width=400&height=300&seq=green-tea-grid-1&orientation=landscape",
    seller: "Mulanje Tea Co.",
    inStock: true,
    minOrder: "150 kg"
  }
];

const categories = ['All', 'Tobacco', 'Tea', 'Coffee', 'Nuts', 'Grains'];

export default function ProductsGrid() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  
  const filteredProducts = selectedCategory === 'All' 
    ? allProducts 
    : allProducts.filter(product => product.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'price') return parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', ''));
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">All Products</h1>
          <p className="text-gray-600">Discover premium agricultural products from verified Malawi exporters</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap ${
                      selectedCategory === category
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort by</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {sortedProducts.length} products
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover object-top"
                />
                {product.inStock && (
                  <div className="absolute top-4 left-4 bg-green-600 text-white px-2 py-1 rounded text-sm font-medium">
                    In Stock
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-black/20 backdrop-blur text-white px-2 py-1 rounded text-sm">
                  {product.category}
                </div>
                <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur text-gray-700 p-2 rounded-full hover:bg-white transition-colors cursor-pointer">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-heart-line"></i>
                  </div>
                </button>
              </div>
              
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {product.name}
                </h3>
                
                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-4 h-4 flex items-center justify-center">
                        <i className={`ri-star-${i < Math.floor(product.rating) ? 'fill' : 'line'} text-yellow-400 text-sm`}></i>
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-xl font-bold text-green-600">
                      {product.price}
                    </span>
                    <span className="text-gray-500 ml-1 text-sm">{product.unit}</span>
                  </div>
                </div>

                <div className="text-sm text-gray-600 mb-3">
                  <p className="truncate">Seller: {product.seller}</p>
                  <p>Min. Order: {product.minOrder}</p>
                </div>

                <Link 
                  href={`/products/${product.id}`}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg text-center hover:bg-green-700 transition-colors cursor-pointer block whitespace-nowrap"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <i className="ri-search-line text-4xl text-gray-400"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600">Try adjusting your filters to find what you're looking for.</p>
          </div>
        )}
      </div>
    </div>
  );
}