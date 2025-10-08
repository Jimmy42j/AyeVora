import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div
      className="bg-white border border-gray-200 rounded-xl overflow-hidden cursor-pointer transition-all duration-200 hover:transform hover:-translate-y-1 hover:shadow-lg"
      onClick={onClick}
    >
      <div className="aspect-square bg-gray-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x300?text=Product+Image';
          }}
        />
      </div>
      <div className="p-2">
        <h3 className="font-bold text-xs text-gray-900 line-clamp-2 mb-1">
          {product.name}
        </h3>
        <p className="text-red-600 font-bold text-xs">
          ${product.price.toFixed(2)}
        </p>
        {product.description && (
          <p className="text-gray-500 text-xs mt-1 line-clamp-2">
            {product.description}
          </p>
        )}
        {product.materials && product.materials.length > 0 && (
          <p className="text-gray-400 text-xs mt-1">
            {product.materials.slice(0, 2).join(', ')}
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
