'use client';

const features = [
  {
    icon: "ri-shield-check-line",
    title: "100% Secure Transactions",
    description: "Every purchase includes 20% insurance coverage protecting both buyers and sellers from any potential losses."
  },
  {
    icon: "ri-award-line",
    title: "Quality Guaranteed",
    description: "All products undergo strict quality control and certification before export. Premium grade products only."
  },
  {
    icon: "ri-global-line",
    title: "Worldwide Shipping",
    description: "We handle all export documentation and international shipping logistics. Door-to-door delivery available."
  },
  {
    icon: "ri-customer-service-2-line",
    title: "Expert Support",
    description: "Dedicated support team with agricultural expertise to guide you through the entire purchasing process."
  },
  {
    icon: "ri-time-line",
    title: "Fast Processing",
    description: "Orders processed within 24 hours. Quick documentation and efficient export procedures."
  },
  {
    icon: "ri-price-tag-3-line",
    title: "Competitive Pricing",
    description: "Direct from source pricing with transparent fees. Fair markup structure for sustainable trade."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose MalawiExport?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We're committed to connecting global buyers with Malawi's finest agricultural products 
            through secure, transparent, and reliable trading platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-lg mb-4">
                <i className={`${feature.icon} text-2xl text-green-600`}></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-green-600 rounded-xl p-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Start Trading?
          </h3>
          <p className="text-green-100 text-lg mb-6 max-w-2xl mx-auto">
            Join thousands of satisfied buyers who trust us for their agricultural import needs. 
            Start exploring premium Malawi products today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">
              Browse Products
            </button>
            <button className="bg-green-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-800 transition-colors cursor-pointer whitespace-nowrap">
              Contact Sales Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}