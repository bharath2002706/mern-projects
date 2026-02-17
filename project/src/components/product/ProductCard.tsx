import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAddToCart, 
  onViewDetails 
}) => {
  const { 
    name, 
    price, 
    discountPrice, 
    imageUrl, 
    rating, 
    reviews, 
    origin, 
    isOnSale, 
    isNewArrival 
  } = product;
  
  const discount = discountPrice ? Math.round((1 - discountPrice / price) * 100) : 0;

  return (
    <Card 
      hoverable 
      className="h-full flex flex-col transition-all duration-300 group"
      onClick={() => onViewDetails(product)}
    >
      {/* Product Badge */}
      {(isOnSale || isNewArrival) && (
        <div className="absolute top-2 left-2 z-10">
          {isOnSale && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              {discount}% OFF
            </span>
          )}
          {isNewArrival && !isOnSale && (
            <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              NEW
            </span>
          )}
        </div>
      )}

      {/* Product Image */}
      <div className="relative h-48 overflow-hidden rounded-t-lg">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Product Info */}
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="font-semibold text-lg text-gray-800 mb-1 line-clamp-1">
          {name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-2">
          Origin: {origin}
        </p>
        
        <div className="flex items-center mb-3">
          <div className="flex items-center text-amber-500">
            <Star size={16} fill="currentColor" />
            <span className="ml-1 text-sm font-medium">{rating}</span>
          </div>
          <span className="mx-2 text-gray-300">|</span>
          <span className="text-sm text-gray-500">{reviews} reviews</span>
        </div>
        
        <div className="mt-auto">
          <div className="flex items-center mb-3">
            {discountPrice ? (
              <>
                <span className="text-lg font-bold text-gray-900">
                  ₹{discountPrice}
                </span>
                <span className="ml-2 text-sm text-gray-500 line-through">
                  ₹{price}
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-gray-900">
                ₹{price}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Button 
              variant="primary" 
              fullWidth
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
            >
              <ShoppingCart size={18} className="mr-1" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;