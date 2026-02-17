import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '../../types';

interface CartItemProps {
  item: CartItemType;
  onIncreaseQuantity: (id: number) => void;
  onDecreaseQuantity: (id: number) => void;
  onRemoveItem: (id: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({
  item,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemoveItem,
}) => {
  const { id, name, imageUrl, quantity, price, discountPrice } = item;
  const itemPrice = discountPrice || price;
  const totalPrice = itemPrice * quantity;

  return (
    <div className="flex py-4 border-b">
      {/* Product Image */}
      <div className="w-20 h-20 rounded-md overflow-hidden flex-shrink-0">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="ml-4 flex-grow">
        <h4 className="font-medium text-gray-800">{name}</h4>
        <div className="mt-1 flex items-center text-gray-600">
          <span className="font-medium text-gray-800">
            ₹{itemPrice}
          </span>
          {discountPrice && (
            <span className="ml-2 text-sm line-through text-gray-500">
              ₹{price}
            </span>
          )}
        </div>

        {/* Quantity Controls */}
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center border rounded-md">
            <button
              className="px-2 py-1 text-gray-600 hover:bg-gray-100"
              onClick={() => onDecreaseQuantity(id)}
              disabled={quantity <= 1}
            >
              <Minus size={16} />
            </button>
            <span className="px-3 py-1 text-gray-800">{quantity}</span>
            <button
              className="px-2 py-1 text-gray-600 hover:bg-gray-100"
              onClick={() => onIncreaseQuantity(id)}
            >
              <Plus size={16} />
            </button>
          </div>

          <div className="flex items-center">
            <span className="font-medium mr-3">₹{totalPrice.toFixed(2)}</span>
            <button
              className="text-red-500 hover:text-red-700"
              onClick={() => onRemoveItem(id)}
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;