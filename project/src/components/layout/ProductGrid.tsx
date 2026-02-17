import React from 'react';
import ProductCard from './ProductCard'; // or wherever you store it
import { Product } from '../../types';

type Props = {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
};

const ProductGrid: React.FC<Props> = ({ products, onAddToCart, onViewDetails }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {products.map(product => (
      <ProductCard
        key={product.id}
        product={product}
        onAddToCart={onAddToCart}
        onViewDetails={onViewDetails}
      />
    ))}
  </div>
);

export default ProductGrid;
