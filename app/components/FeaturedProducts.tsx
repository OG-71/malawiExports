'use client';

import Link from 'next/link';

const products = [
  {
    id: 1,
    name: "Premium Malawi Tobacco Leaves",
    category: "Tobacco",
    price: "$45.00",
    unit: "per kg",
    rating: 4.8,
    reviews: 124,
    image: "https://readdy.ai/api/search-image?query=High%20quality%20dried%20tobacco%20leaves%20from%20Malawi%20arranged%20in%20neat%20bundles%2C%20golden%20brown%20color%2C%20premium%20grade%20tobacco%20with%20excellent%20texture%2C%20professional%20product%20photography%20on%20clean%20white%20background%2C%20commercial%20grade%20agricultural%20product&width=400&height=300&seq=tobacco-product-1&orientation=landscape",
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
    image: "https://readdy.ai/api/search-image?query=Premium%20black%20tea%20leaves%20from%20Malawi%20mountains%2C%20loose%20leaf%20tea%20with%20rich%20dark%20color%20and%20perfect%20texture%2C%20elegant%20presentation%20in%20professional%20product%20photography%2C%20clean%20white%20background%2C%20export%20quality%20tea&width=400&height=300&seq=tea-product-1&orientation=landscape",
    seller: "Thyolo Tea Estates",
    inStock: true,
    minOrder: "200 kg"
  },
  {
    id: 3,
    name: "Arabica Coffee Beans",
    category: "Coffee",
    price: "$18.75",
    unit: "per kg",
    rating: 4.7,
    reviews: 156,
    image: "https://readdy.ai/api/search-image?query=Premium%20Arabica%20coffee%20beans%20from%20Malawi%20highlands%2C%20rich%20brown%20roasted%20beans%20with%20perfect%20texture%20and%20shine%2C%20professional%20product%20photography%20on%20clean%20white%20background%2C%20export%20quality%20coffee%20beans&width=400&height=300&seq=coffee-product-1&orientation=landscape",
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
    image: "https://readdy.ai/api/search-image?query=Premium%20macadamia%20nuts%20from%20Malawi%2C%20perfectly%20shelled%20white%20nuts%20with%20smooth%20texture%2C%20arranged%20beautifully%20for%20professional%20product%20photography%2C%20clean%20white%20background%2C%20export%20quality%20nuts&width=400&height=300&seq=nuts-product-1&orientation=landscape",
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
    image: "https://readdy.ai/api/search-image?query=Premium%20white%20maize%20corn%20kernels%20from%20Malawi%2C%20clean%20uniform%20grains%20with%20perfect%20texture%20and%20color%2C%20professional%20product%20photography%20on%20clean%20white%20background%2C%20export%20quality%20grain&width=400&height=300&seq=grain-product-1&orientation=landscape",
    seller: "Central Region Grains",
    inStock: true,
    minOrder: "1000 kg"
  },
  {
    id: 6,
    name: "Groundnuts (Peanuts)",
    category: "Nuts",
    price: "$15.50",
    unit: "per kg",
    rating: 4.7,
    reviews: 112,
    image: "https://readdy.ai/api/search-image?query=Premium%20groundnuts%20peanuts%20from%20Malawi%2C%20shelled%20nuts%20with%20perfect%20texture%20and%20natural%20color%2C%20arranged%20for%20professional%20product%20photography%2C%20clean%20white%20background%2C%20export%20quality%20groundnuts&width=400&height=300&seq=groundnuts-product-1&orientation=landscape",
    seller: "Northern Groundnut Co.",
    inStock: true,
    minOrder: "300 kg"
  }
];

export default function FeaturedProducts() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover premium agricultural products from verified Malawi exporters. 
            All products include quality certification and insurance coverage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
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
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-4 h-4 flex items-center justify-center">
                        <i className={`ri-star-${i < Math.floor(product.rating) ? 'fill' : 'line'} text-yellow-400 text-sm`}></i>
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-2xl font-bold text-green-600">
                      {product.price}
                    </span>
                    <span className="text-gray-500 ml-1">{product.unit}</span>
                  </div>
                </div>

                <div className="text-sm text-gray-600 mb-3">
                  <p>Seller: {product.seller}</p>
                  <p>Min. Order: {product.minOrder}</p>
                </div>

                <div className="flex gap-2">
                  <Link href={`/products/${product.id}`} className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg text-center hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap">
                    View Details
                  </Link>
                  <button className="bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer whitespace-nowrap">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-heart-line"></i>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/products" className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}