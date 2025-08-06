'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-['Pacifico'] text-green-400 mb-4">MalawiExport</div>
            <p className="text-gray-400 mb-4">
              Connecting Malawi's finest agricultural produce with global markets. 
              Supporting local farmers and exporters worldwide.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 flex items-center justify-center cursor-pointer">
                <i className="ri-facebook-fill text-xl text-gray-400 hover:text-green-400 transition-colors"></i>
              </div>
              <div className="w-8 h-8 flex items-center justify-center cursor-pointer">
                <i className="ri-twitter-fill text-xl text-gray-400 hover:text-green-400 transition-colors"></i>
              </div>
              <div className="w-8 h-8 flex items-center justify-center cursor-pointer">
                <i className="ri-instagram-fill text-xl text-gray-400 hover:text-green-400 transition-colors"></i>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Products</h3>
            <ul className="space-y-2">
              <li><Link href="/categories/tobacco" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Tobacco</Link></li>
              <li><Link href="/categories/tea" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Tea</Link></li>
              <li><Link href="/categories/coffee" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Coffee</Link></li>
              <li><Link href="/categories/nuts" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Nuts & Seeds</Link></li>
              <li><Link href="/categories/grains" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Grains</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link href="/help" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Help Center</Link></li>
              <li><Link href="/shipping" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Shipping Info</Link></li>
              <li><Link href="/insurance" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Insurance</Link></li>
              <li><Link href="/quality" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Quality Assurance</Link></li>
              <li><Link href="/returns" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Returns</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Contact</Link></li>
              <li><Link href="/careers" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Careers</Link></li>
              <li><Link href="/become-seller" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Become a Seller</Link></li>
              <li><Link href="/press" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Press</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">
              © 2024 MalawiExport. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Privacy Policy</Link>
              <Link href="/terms" className="text-gray-400 hover:text-green-400 transition-colors cursor-pointer">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}