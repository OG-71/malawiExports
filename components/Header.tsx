'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-['Pacifico'] text-green-600">MalawiExport</div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/products" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer whitespace-nowrap">
              Products
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer whitespace-nowrap">
              Categories
            </Link>
            <Link href="/sellers" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer whitespace-nowrap">
              Sellers
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer whitespace-nowrap">
              About Us
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer whitespace-nowrap">
              Contact
            </Link>
            <Link href="/login" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap">
              Sign In
            </Link>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-6 h-6 flex items-center justify-center cursor-pointer"
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col space-y-4">
              <Link href="/products" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">
                Products
              </Link>
              <Link href="/categories" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">
                Categories
              </Link>
              <Link href="/sellers" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">
                Sellers
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">
                About Us
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">
                Contact
              </Link>
              <Link href="/login" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors cursor-pointer text-center whitespace-nowrap">
                Sign In
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}