
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import { Product } from './types';
import { PRODUCTS } from './constants';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    const orderSection = document.getElementById('order-form');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      setOrderPlaced(false);
      setSelectedProduct(null);
    }, 5000); // Reset after 5 seconds
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header onOpenModal={() => setIsModalOpen(true)} />
      <main>
        <Hero />
        <ProductGrid 
          products={PRODUCTS} 
          selectedProduct={selectedProduct}
          onSelectProduct={handleSelectProduct}
        />
        <OrderForm 
          selectedProduct={selectedProduct} 
          onPlaceOrder={handlePlaceOrder}
          orderPlaced={orderPlaced}
        />
      </main>
      <Footer />
      <LoginModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default App;
