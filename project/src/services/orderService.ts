import axios from 'axios';
import { CartItem } from '../types';

export const checkout = async (
  items: CartItem[],
  subtotal: number,
  shipping: number,
  total: number
) => {
  const response = await axios.post('http://localhost:5001/api/orders/checkout', {
    items,
    subtotal,
    shipping,
    total,
  });

  return response.data;
};
