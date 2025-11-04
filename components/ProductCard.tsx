
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isSelected: boolean;
  onSelect: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isSelected, onSelect }) => {
  return (
    <div className={`bg-gray-800 rounded-lg overflow-hidden shadow-lg transition-all duration-300 ${isSelected ? 'ring-4 ring-cyan-500 scale-105' : 'ring-2 ring-transparent hover:ring-cyan-600'}`}>
      <img className="w-full h-48 object-cover" src={product.imageUrl} alt={product.name} />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white">{product.name}</h3>
        <button
          onClick={() => onSelect(product)}
          className={`mt-4 w-full px-4 py-2 font-semibold rounded-md transition-colors ${isSelected ? 'bg-cyan-500 text-white cursor-default' : 'bg-gray-700 text-gray-200 hover:bg-cyan-600 hover:text-white'}`}
          disabled={isSelected}
        >
          {isSelected ? 'Selected' : 'Select This Design'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
