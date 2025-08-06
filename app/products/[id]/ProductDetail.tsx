'use client';

import Link from 'next/link';
import { useState } from 'react';

const productData = {
  '1': {
    id: 1,
    name: "Premium Malawi Tobacco Leaves",
    category: "Tobacco",
    basePrice: 34.62, // Base price before 30% markup
    price: "$45.00", // Price with 30% markup
    unit: "per kg",
    rating: 4.8,
    reviews: 124,
    images: [
      "https://readdy.ai/api/search-image?query=High%20quality%20dried%20tobacco%20leaves%20from%20Malawi%20arranged%20in%20neat%20bundles%2C%20golden%20brown%20color%2C%20premium%20grade%20tobacco%20with%20excellent%20texture%2C%20professional%20product%20photography%20on%20clean%20white%20background%2C%20commercial%20grade%20agricultural%20product&width=800&height=600&seq=tobacco-detail-1&orientation=landscape",
      "https://readdy.ai/api/search-image?query=Close%20up%20view%20of%20premium%20Malawi%20tobacco%20leaves%20showing%20texture%20and%20quality%2C%20golden%20brown%20dried%20leaves%20with%20perfect%20curing%2C%20professional%20product%20photography%2C%20clean%20white%20background&width=800&height=600&seq=tobacco-detail-2&orientation=landscape"
    ],
    seller: {
      name: "Lilongwe Tobacco Co.",
      rating: 4.9,
      yearsInBusiness: 15,
      totalSales: "2,400+ tons",
      location: "Lilongwe, Malawi"
    },
    inStock: true,
    minOrder: 500,
    maxOrder: 10000,
    availability: "Available",
    shippingTime: "7-14 business days",
    description: "Premium grade tobacco leaves from the fertile soils of Malawi. Our tobacco is carefully selected, properly cured, and quality-tested to meet international standards. Perfect for commercial tobacco processing and manufacturing.",
    specifications: {
      "Grade": "Premium A",
      "Moisture Content": "12-13%",
      "Nicotine Level": "2.5-3.2%",
      "Leaf Size": "Large",
      "Curing Method": "Flue-cured",
      "Harvest Year": "2024",
      "Packaging": "50kg bales"
    },
    certifications: ["ISO 9001", "HACCP", "Organic Certified", "Fair Trade"]
  },
  '2': {
    id: 2,
    name: "Malawi Gold Tea Premium Grade",
    category: "Tea",
    basePrice: 21.92,
    price: "$28.50",
    unit: "per kg",
    rating: 4.9,
    reviews: 89,
    images: [
      "https://readdy.ai/api/search-image?query=Premium%20black%20tea%20leaves%20from%20Malawi%20mountains%2C%20loose%20leaf%20tea%20with%20rich%20dark%20color%20and%20perfect%20texture%2C%20elegant%20presentation%20in%20professional%20product%20photography%2C%20clean%20white%20background%2C%20export%20quality%20tea&width=800&height=600&seq=tea-detail-1&orientation=landscape"
    ],
    seller: {
      name: "Thyolo Tea Estates",
      rating: 4.8,
      yearsInBusiness: 22,
      totalSales: "1,800+ tons",
      location: "Thyolo, Malawi"
    },
    inStock: true,
    minOrder: 200,
    maxOrder: 5000,
    availability: "Available",
    shippingTime: "5-10 business days",
    description: "High-altitude grown tea from the mountains of Thyolo. Rich, full-bodied flavor with excellent aroma. Perfect for premium tea blends and retail packaging.",
    specifications: {
      "Grade": "PEKOE",
      "Altitude": "1,200-1,500m",
      "Processing": "Orthodox",
      "Moisture": "3-4%",
      "Caffeine": "3-4%",
      "Harvest": "Year-round",
      "Packaging": "25kg bags"
    },
    certifications: ["Rainforest Alliance", "Organic", "Fair Trade", "ISO 22000"]
  }
};

export default function ProductDetail({ productId }: { productId: string }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(500);
  const [showOrderForm, setShowOrderForm] = useState(false);
  
  const product = productData[productId as keyof typeof productData];
  
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
          <Link href="/products" className="text-green-600 hover:text-green-700">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = (product.basePrice * quantity * 1.3).toFixed(2); // 30% markup
  const insuranceFee = (product.basePrice * quantity * 0.2).toFixed(2); // 20% insurance
  const finalTotal = (product.basePrice * quantity * 1.5).toFixed(2); // Total with markup + insurance

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-6">
          <Link href="/products" className="text-green-600 hover:text-green-700 flex items-center">
            <div className="w-4 h-4 flex items-center justify-center mr-2">
              <i className="ri-arrow-left-line"></i>
            </div>
            Back to Products
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="mb-4">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-cover object-top rounded-lg"
              />
            </div>
            <div className="flex gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 cursor-pointer ${selectedImage === index ? 'border-green-600' : 'border-gray-200'}`}
                >
                  <img src={image} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                {product.category}
              </span>
              <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium ml-2">
                {product.availability}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            
            <div className="flex items-center mb-4">
              <div className="flex items-center mr-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-5 h-5 flex items-center justify-center">
                    <i className={`ri-star-${i < Math.floor(product.rating) ? 'fill' : 'line'} text-yellow-400`}></i>
                  </div>
                ))}
              </div>
              <span className="text-gray-600">{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="mb-6">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {product.price} <span className="text-lg font-normal text-gray-500">{product.unit}</span>
              </div>
              <p className="text-gray-600">Minimum order: {product.minOrder} kg</p>
              <p className="text-gray-600">Maximum order: {product.maxOrder.toLocaleString()} kg</p>
              <p className="text-gray-600">Shipping time: {product.shippingTime}</p>
            </div>

            {/* Order Form */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4">Place Order</h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity (kg)
                </label>
                <input
                  type="number"
                  min={product.minOrder}
                  max={product.maxOrder}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(product.minOrder, parseInt(e.target.value) || product.minOrder))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span>Base price ({quantity} kg):</span>
                  <span>${(product.basePrice * quantity).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Service fee (30%):</span>
                  <span>${(product.basePrice * quantity * 0.3).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Insurance (20%):</span>
                  <span>${insuranceFee}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-semibold">
                  <span>Total:</span>
                  <span>${finalTotal}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setShowOrderForm(true)}
                  className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Request Quote
                </button>
                <button className="bg-gray-200 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-300 transition-colors cursor-pointer whitespace-nowrap">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-heart-line"></i>
                  </div>
                </button>
              </div>
            </div>

            {/* Seller Info */}
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2">Seller Information</h4>
              <div className="space-y-1 text-sm">
                <p><strong>{product.seller.name}</strong></p>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-4 h-4 flex items-center justify-center">
                      <i className={`ri-star-${i < Math.floor(product.seller.rating) ? 'fill' : 'line'} text-yellow-400 text-xs`}></i>
                    </div>
                  ))}
                  <span className="ml-1">({product.seller.rating})</span>
                </div>
                <p>Experience: {product.seller.yearsInBusiness} years</p>
                <p>Total sales: {product.seller.totalSales}</p>
                <p>Location: {product.seller.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-12">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button className="border-b-2 border-green-600 py-2 px-1 text-green-600 font-medium cursor-pointer whitespace-nowrap">
                Description
              </button>
              <button className="border-b-2 border-transparent py-2 px-1 text-gray-500 hover:text-gray-700 cursor-pointer whitespace-nowrap">
                Specifications
              </button>
              <button className="border-b-2 border-transparent py-2 px-1 text-gray-500 hover:text-gray-700 cursor-pointer whitespace-nowrap">
                Certifications
              </button>
            </nav>
          </div>

          <div className="py-6">
            <div className="prose max-w-none">
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="mt-6">
              <h4 className="font-semibold mb-3">Product Specifications</h4>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium">{key}:</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-semibold mb-3">Certifications</h4>
              <div className="flex flex-wrap gap-2">
                {product.certifications.map((cert, index) => (
                  <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Form Modal */}
      {showOrderForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Request Quote</h3>
              <button 
                onClick={() => setShowOrderForm(false)}
                className="w-8 h-8 flex items-center justify-center cursor-pointer"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Company Name</label>
                <input type="text" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Contact Person</label>
                <input type="text" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input type="email" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input type="tel" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Delivery Address</label>
                <textarea className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 h-20"></textarea>
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-sm"><strong>Order Summary:</strong></p>
                <p className="text-sm">{product.name} - {quantity} kg</p>
                <p className="text-sm font-semibold">Total: ${finalTotal}</p>
              </div>
              <button 
                type="submit"
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                Submit Quote Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}