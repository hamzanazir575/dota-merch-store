'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-white border-b border-gray-200">
      <nav
        ref={navRef}
        className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between relative"
      >
        <Link
          href="/"
          className="text-xl font-bold text-gray-900 cursir-pointer"
        >
          Shopify Practice Store
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl text-gray-700 hover:text-black hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          <span
            className={`inline-block transition-transform duration-300 ease-in-out ${isOpen ? 'rotate-90 scale-110' : 'rotate-0 scale-100'}`}
          >
            {isOpen ? '✕' : '☰'}
          </span>
        </button>
        <div className="hidden md:flex items-center gap-8">
          <Link
            href={`/`}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-all duration-300 ease-in-out hover:-translate-y-1"
          >
            Home
          </Link>
          <Link
            href={`/collections`}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-all duration-300 ease-in-out hover:-translate-y-1"
          >
            Collections
          </Link>
          <Link
            href={`/products`}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-all duration-300 ease-in-out hover:-translate-y-1"
          >
            Products
          </Link>
          <Link
            href={`/cart`}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-all duration-300 ease-in-out hover:-translate-y-1"
          >
            Cart
          </Link>
        </div>

        <div
          className={`absolute top-full left-0 w-full bg-white border-b border-gray-200 px-6 flex flex-col gap-4 md:hidden z-50 overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-60 opacity-100 py-6' : 'max-h-0 opacity-0 py-0'
          }`}
        >
          <Link
            href={`/`}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg px-3 py-2 transition-all duration-300 ease-in-out"
          >
            Home
          </Link>
          <Link
            href={`/collections/hero-jerseys`}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg px-3 py-2 transition-all duration-300 ease-in-out"
          >
            Collections
          </Link>
          <Link
            href={`/products/tormentor-mousepad`}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg px-3 py-2 transition-all duration-300 ease-in-out"
          >
            Products
          </Link>
        </div>
      </nav>
    </header>
  );
}
