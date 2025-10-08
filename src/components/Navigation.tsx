import React, { useState } from 'react';
import { Search, ShoppingCart, Heart, User, Menu, X } from 'lucide-react';

interface NavigationProps {
  cartCount: number;
  wishlistCount: number;
  isLoggedIn: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ cartCount, wishlistCount, isLoggedIn }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Implement search functionality
    console.log('Searching for:', searchQuery);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  return (
    <nav className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="text-2xl font-bold text-gray-900">
              AyeVora
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="/" className="text-gray-900 hover:text-gray-600 px-3 py-2 text-sm font-medium">
                Home
              </a>
              <a href="/shop" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                Shop
              </a>
              <a href="/shop?category=Men" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                Men
              </a>
              <a href="/shop?category=Women" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                Women
              </a>
              <a href="/shop?category=Kids" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                Kids
              </a>
              <a href="/shop?category=Accessories" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                Accessories
              </a>
            </div>
          </div>

          {/* Search and Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="relative">
              <div className="flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              </div>
            </form>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={toggleUserMenu}
                className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
              >
                <User size={20} />
              </button>
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                  {isLoggedIn ? (
                    <>
                      <a href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        My Profile
                      </a>
                      <a href="/wishlist" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Wishlist
                      </a>
                      <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <a href="/login" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Login
                      </a>
                      <a href="/signup" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Sign Up
                      </a>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Cart */}
            <a href="/cart" className="relative p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </a>

            {/* Wishlist */}
            <a href="/wishlist" className="relative p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                </div>
              </form>

              {/* Mobile Menu Items */}
              <a href="/" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-gray-600">
                Home
              </a>
              <a href="/shop" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900">
                Shop
              </a>
              <a href="/shop?category=Men" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900">
                Men
              </a>
              <a href="/shop?category=Women" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900">
                Women
              </a>
              <a href="/shop?category=Kids" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900">
                Kids
              </a>
              <a href="/shop?category=Accessories" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900">
                Accessories
              </a>

              {/* Mobile User Menu */}
              <div className="border-t border-gray-200 pt-4 mt-4">
                {isLoggedIn ? (
                  <>
                    <a href="/profile" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900">
                      My Profile
                    </a>
                    <a href="/wishlist" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900">
                      Wishlist
                    </a>
                    <button className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900">
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <a href="/login" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900">
                      Login
                    </a>
                    <a href="/signup" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900">
                      Sign Up
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
