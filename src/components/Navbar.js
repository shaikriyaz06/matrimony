import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-800 text-white py-2 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              +91 9000626386
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              contact-ngo-colony@gmail.com
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-yellow-400">✓ Verified Profiles</span>
            <span className="text-green-400">🔒 100% Secure</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 no-underline">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-800 rounded-full flex items-center justify-center">
                <span className="text-2xl">🕌</span>
              </div>
              <div>
                <span className="text-gray-800 font-bold text-2xl block">NGO Colony</span>
                <span className="text-green-600 text-sm font-medium">Matrimony</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <Link 
                to="/" 
                className={`py-2 px-4 font-medium transition-all duration-300 rounded-lg ${
                  isActive('/') 
                    ? 'text-green-600 bg-green-50' 
                    : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                }`}
                style={{textDecoration: 'none'}}
              >
                Home
              </Link>
              <Link 
                to="/profiles" 
                className={`py-2 px-4 font-medium transition-all duration-300 rounded-lg ${
                  isActive('/profiles') 
                    ? 'text-green-600 bg-green-50' 
                    : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                }`}
                style={{textDecoration: 'none'}}
              >
                Profiles
              </Link>
              {/* <div className="relative group">
                <button className="py-2 px-4 font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-300 flex items-center gap-1">
                  Browse Profiles
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <Link to="/search" className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors">Quick Search</Link>
                  <Link to="/advanced-search" className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors">Advanced Search</Link>
                  <Link to="/recently-joined" className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors">Recently Joined</Link>
                </div>
              </div>
              <Link 
                to="/success-stories" 
                className="py-2 px-4 font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-300"
                style={{textDecoration: 'none'}}
              >
                Success Stories
              </Link>
              <Link 
                to="/membership" 
                className="py-2 px-4 font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-300"
                style={{textDecoration: 'none'}}
              >
                Membership
              </Link> */}
            </div>

            {/* Search & Auth */}
            <div className="hidden lg:flex items-center gap-4">
              <button 
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <Link 
                to="/login" 
                className={`py-2 px-6 font-medium transition-all duration-300 rounded-lg border-2 ${
                  isActive('/login') 
                    ? 'text-green-600 border-green-600 bg-green-50' 
                    : 'text-gray-700 border-gray-300 hover:border-green-600 hover:text-green-600'
                }`}
                style={{textDecoration: 'none'}}
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="py-2 px-6 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                style={{textDecoration: 'none'}}
              >
                Register Free
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-300"
            >
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Search Bar */}
          {searchOpen && (
            <div className="border-t border-gray-200 py-4">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search profiles by name, location, profession..."
                  className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          )}

          {/* Mobile Menu */}
          <div className={`lg:hidden border-t border-gray-200 ${isOpen ? 'block' : 'hidden'}`}>
            <div className="py-4 space-y-2">
              <Link 
                to="/" 
                className={`block py-3 px-4 font-medium transition-all duration-300 rounded-lg ${
                  isActive('/') ? 'text-green-600 bg-green-50' : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                }`}
                style={{textDecoration: 'none'}}
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/profiles" 
                className={`block py-3 px-4 font-medium transition-all duration-300 rounded-lg ${
                  isActive('/profiles') ? 'text-green-600 bg-green-50' : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                }`}
                style={{textDecoration: 'none'}}
                onClick={() => setIsOpen(false)}
              >
                Profiles
              </Link>
              {/* <Link 
                to="/success-stories" 
                className="block py-3 px-4 font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-300"
                style={{textDecoration: 'none'}}
                onClick={() => setIsOpen(false)}
              >
                Success Stories
              </Link> */}
              {/* <Link 
                to="/membership" 
                className="block py-3 px-4 font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-300"
                style={{textDecoration: 'none'}}
                onClick={() => setIsOpen(false)}
              >
                Membership
              </Link> */}
              <div className="border-t border-gray-200 pt-4 mt-4">
                <Link 
                  to="/login" 
                  className="block py-3 px-4 font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-300 mb-2"
                  style={{textDecoration: 'none'}}
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="block py-3 px-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-lg text-center"
                  style={{textDecoration: 'none'}}
                  onClick={() => setIsOpen(false)}
                >
                  Register Free
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;