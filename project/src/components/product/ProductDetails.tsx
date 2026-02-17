import React, { useState } from 'react';
import { Star, ShoppingCart, Truck, Clock, ShieldCheck, X } from 'lucide-react';
import { Product, ReviewType } from '../../types';
import Button from '../ui/Button';

interface ProductDetailsProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

// Mock reviews
const mockReviews: ReviewType[] = [
  {
    id: 1,
    userName: 'Rajesh Kumar',
    rating: 5,
    date: '2023-05-15',
    comment: 'Absolutely delicious mangoes! They arrived perfectly ripe and the flavor was exceptional.'
  },
  {
    id: 2,
    userName: 'Anita Sharma',
    rating: 4,
    date: '2023-05-10',
    comment: 'Very good quality. The mangoes were sweet and juicy. Just a bit overripe on arrival.'
  },
  {
    id: 3,
    userName: 'Vikram Singh',
    rating: 5,
    date: '2023-05-08',
    comment: 'Best Alphonso mangoes I\'ve had in years! Will definitely order again.'
  }
];

const ProductDetails: React.FC<ProductDetailsProps> = ({ 
  product, 
  onClose, 
  onAddToCart 
}) => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description');

  if (!product) return null;

  const { 
    name, 
    description, 
    price, 
    discountPrice, 
    imageUrl, 
    rating, 
    reviews, 
    origin, 
    weight, 
    category,
    inStock
  } = product;

  const discount = discountPrice ? Math.round((1 - discountPrice / price) * 100) : 0;
  const actualPrice = discountPrice || price;
  
  const handleQuantityChange = (value: number) => {
    if (value >= 1) {
      setQuantity(value);
    }
  };

  const handleAddToCart = () => {
    onAddToCart({
      ...product,
      quantity
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full mx-auto my-8">
          {/* Close Button */}
          <button 
            className="absolute right-4 top-4 text-gray-500 hover:text-gray-700 z-10"
            onClick={onClose}
          >
            <X size={24} />
          </button>
          
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Product Image */}
            <div className="p-6 flex items-center justify-center bg-gray-50 rounded-t-lg md:rounded-l-lg md:rounded-tr-none">
              <div className="relative">
                <img 
                  src={imageUrl} 
                  alt={name}
                  className="w-full object-contain max-h-80 md:max-h-96"
                />
                {discount > 0 && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {discount}% OFF
                  </div>
                )}
              </div>
            </div>
            
            {/* Product Info */}
            <div className="p-6 flex flex-col">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{name}</h2>
              
              <div className="flex items-center mb-4">
                <div className="flex items-center text-amber-500">
                  <Star size={18} fill="currentColor" className="mr-1" />
                  <span className="font-medium">{rating}</span>
                </div>
                <span className="mx-2 text-gray-300">|</span>
                <span className="text-gray-500">{reviews} reviews</span>
              </div>
              
              <div className="mb-4">
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold text-gray-900 mr-3">
                    ₹{actualPrice}
                  </span>
                  {discountPrice && (
                    <span className="text-lg text-gray-500 line-through">
                      ₹{price}
                    </span>
                  )}
                </div>
                {discount > 0 && (
                  <p className="text-green-600 text-sm mt-1">
                    You save ₹{(price - actualPrice).toFixed(2)} ({discount}%)
                  </p>
                )}
              </div>
              
              <div className="flex flex-col space-y-2 mb-6 text-sm text-gray-600">
                <p><span className="font-medium">Category:</span> {category}</p>
                <p><span className="font-medium">Origin:</span> {origin}</p>
                <p><span className="font-medium">Weight:</span> {weight}</p>
                <p><span className="font-medium">Availability:</span> {inStock ? (
                  <span className="text-green-600">In Stock</span>
                ) : (
                  <span className="text-red-600">Out of Stock</span>
                )}</p>
              </div>
              
              {/* Quantity and Add to Cart */}
              <div className="mb-6">
                <label className="block text-gray-700 mb-2">Quantity</label>
                <div className="flex items-center">
                  <button 
                    className="px-3 py-1 border rounded-l-md bg-gray-100 hover:bg-gray-200"
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    className="w-16 border-t border-b text-center py-1"
                    value={quantity}
                    onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                    min="1"
                  />
                  <button 
                    className="px-3 py-1 border rounded-r-md bg-gray-100 hover:bg-gray-200"
                    onClick={() => handleQuantityChange(quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              
              <Button 
                variant="primary" 
                size="lg"
                onClick={handleAddToCart}
                disabled={!inStock}
                className="mb-6"
              >
                <ShoppingCart size={20} className="mr-2" />
                {inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              
              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="flex items-center text-gray-600 text-sm">
                  <Truck size={16} className="mr-2 text-green-600" />
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center text-gray-600 text-sm">
                  <Clock size={16} className="mr-2 text-blue-600" />
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center text-gray-600 text-sm">
                  <ShieldCheck size={16} className="mr-2 text-orange-600" />
                  <span>Quality Guarantee</span>
                </div>
              </div>
              
              {/* Tabs */}
              <div className="border-t border-b mt-auto">
                <div className="flex">
                  <button 
                    className={`py-3 px-4 font-medium border-b-2 transition-colors ${
                      activeTab === 'description' 
                        ? 'border-orange-500 text-orange-600' 
                        : 'border-transparent text-gray-600 hover:text-gray-800'
                    }`}
                    onClick={() => setActiveTab('description')}
                  >
                    Description
                  </button>
                  <button 
                    className={`py-3 px-4 font-medium border-b-2 transition-colors ${
                      activeTab === 'reviews' 
                        ? 'border-orange-500 text-orange-600' 
                        : 'border-transparent text-gray-600 hover:text-gray-800'
                    }`}
                    onClick={() => setActiveTab('reviews')}
                  >
                    Reviews ({mockReviews.length})
                  </button>
                </div>
              </div>
              
              {/* Tab Content */}
              <div className="py-4 overflow-y-auto max-h-40">
                {activeTab === 'description' ? (
                  <div className="text-gray-700">{description}</div>
                ) : (
                  <div className="space-y-4">
                    {mockReviews.map((review) => (
                      <div key={review.id} className="border-b pb-3">
                        <div className="flex justify-between mb-1">
                          <span className="font-medium">{review.userName}</span>
                          <span className="text-gray-500 text-sm">{review.date}</span>
                        </div>
                        <div className="flex items-center mb-2">
                          {Array.from({ length: 5 }).map((_, index) => (
                            <Star 
                              key={index}
                              size={14}
                              className={index < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}
                            />
                          ))}
                        </div>
                        <p className="text-gray-600 text-sm">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;