import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, ProductService } from '../services/products';

interface ProductContextType {
  products: Product[];
  filteredProducts: Product[];
  setFilteredProducts: (products: Product[]) => void;
  searchProducts: (query: string) => void;
  filterByCategory: (category: string) => void;
  filterBySeason: (season: string) => void;
  filterByMaterial: (material: string) => void;
  filterByTemperature: (temp: number) => void;
  clearFilters: () => void;
  loading: boolean;
  categories: string[];
  seasons: string[];
  materials: string[];
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(ProductService.getAllProducts());
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [loading, setLoading] = useState(false);
  const [categories] = useState<string[]>(ProductService.getCategories());
  const [seasons] = useState<string[]>(ProductService.getSeasons());
  const [materials] = useState<string[]>(ProductService.getMaterials());

  const searchProducts = (query: string) => {
    setLoading(true);
    const results = ProductService.searchProducts(query);
    setFilteredProducts(results);
    setLoading(false);
  };

  const filterByCategory = (category: string) => {
    setLoading(true);
    const results = ProductService.getProductsByCategory(category);
    setFilteredProducts(results);
    setLoading(false);
  };

  const filterBySeason = (season: string) => {
    setLoading(true);
    const results = ProductService.getProductsBySeason(season);
    setFilteredProducts(results);
    setLoading(false);
  };

  const filterByMaterial = (material: string) => {
    setLoading(true);
    const results = ProductService.getProductsByMaterial(material);
    setFilteredProducts(results);
    setLoading(false);
  };

  const filterByTemperature = (temp: number) => {
    setLoading(true);
    const results = ProductService.getProductsByTemperature(temp);
    setFilteredProducts(results);
    setLoading(false);
  };

  const clearFilters = () => {
    setFilteredProducts(products);
  };

  return (
    <ProductContext.Provider value={{
      products,
      filteredProducts,
      setFilteredProducts,
      searchProducts,
      filterByCategory,
      filterBySeason,
      filterByMaterial,
      filterByTemperature,
      clearFilters,
      loading,
      categories,
      seasons,
      materials
    }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
