import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';

type NavbarProps = {
  cartItemCount: number;
  onCartClick: () => void;
};

const Navbar: React.FC<NavbarProps> = ({ cartItemCount, onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="bg-blue-600 text-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and Desktop Nav */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold mr-4">MangoMart</h1>
            <nav className="hidden md:flex space-x-6">
              <Link to="/" className="hover:text-orange-300 transition">Home</Link>
              <Link to="/all" className="hover:text-orange-300 transition">All Mangoes</Link>
              <Link to="/seasonal" className="hover:text-orange-300 transition">Seasonal</Link>
              <Link to="/deals" className="hover:text-orange-300 transition">Deals</Link>
            </nav>
          </div>

          {/* Search */}
          <div className="hidden md:flex items-center flex-1 max-w-xl mx-6">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for mangoes..."
                className="w-full py-2 px-4 pr-10 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-300"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute right-3 top-2.5 text-gray-500" size={20} />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Link to="/login" className="hidden md:flex items-center hover:text-orange-300 transition">
              <User size={20} className="mr-1" />
              Login
            </Link>

            <button
              className="relative hover:text-orange-300 transition"
              onClick={onCartClick}
            >
              <ShoppingCart size={22} />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            <button className="md:hidden" onClick={toggleMenu}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Search - Mobile */}
        <div className="mt-3 md:hidden">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for mangoes..."
              className="w-full py-2 px-4 pr-10 rounded-lg text-gray-800 focus:outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute right-3 top-2.5 text-gray-500" size={20} />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-blue-700 py-4 px-4 animate-fade-in">
          <nav className="flex flex-col space-y-3">
            <Link to="/" className="text-white hover:text-orange-300 transition py-2">Home</Link>
            <Link to="/all" className="text-white hover:text-orange-300 transition py-2">All Mangoes</Link>
            <Link to="/seasonal" className="text-white hover:text-orange-300 transition py-2">Seasonal</Link>
            <Link to="/deals" className="text-white hover:text-orange-300 transition py-2">Deals</Link>
            <Link to="/login" className="text-white hover:text-orange-300 transition py-2">Login / Register</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
