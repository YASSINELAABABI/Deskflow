
import React, { useState, useEffect } from 'react';
import { Product, FormData } from '../types';
import { WHATSAPP_LINK } from '../constants';
import PayPalIcon from './icons/PayPalIcon';
import MasterCardIcon from './icons/MasterCardIcon';
import WhatsAppIcon from './icons/WhatsAppIcon';

interface OrderFormProps {
  selectedProduct: Product | null;
  orderPlaced: boolean;
  onPlaceOrder: () => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ selectedProduct, orderPlaced, onPlaceOrder }) => {
  const [formData, setFormData] = useState<FormData>({ name: '', phone: '', email: '', city: '' });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  useEffect(() => {
    if (orderPlaced) {
        setFormData({ name: '', phone: '', email: '', city: '' });
        setErrors({});
    }
  }, [orderPlaced]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Email is not valid';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      console.log('Order submitted:', { ...formData, product: selectedProduct?.name });
      onPlaceOrder();
    }
  };

  if (orderPlaced) {
    return (
      <section id="order-form" className="py-16 sm:py-24 bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-cyan-400">Thank You!</h2>
            <p className="mt-4 text-lg text-gray-300">Your order has been placed successfully. We will contact you shortly to confirm the details.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="order-form" className="py-16 sm:py-24 bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Complete Your Order</h2>
            {!selectedProduct && <p className="mt-4 text-yellow-400">Please select a design from above to proceed.</p>}
          </div>
          
          <form onSubmit={handleSubmit} className={`transition-opacity duration-500 ${!selectedProduct ? 'opacity-40 pointer-events-none' : 'opacity-100'}`}>
            {selectedProduct && (
              <div className="mb-6 p-4 bg-gray-700 rounded-lg text-center">
                <p className="font-semibold text-lg">You've selected: <span className="text-cyan-400">{selectedProduct.name}</span></p>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500" />
                {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300">Phone Number</label>
                <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500" />
                {errors.phone && <p className="mt-1 text-sm text-red-400">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email (Optional)</label>
                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500" />
                {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
              </div>
               <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-300">City</label>
                <input type="text" name="city" id="city" value={formData.city} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500" />
                {errors.city && <p className="mt-1 text-sm text-red-400">{errors.city}</p>}
              </div>
            </div>

            <div className="mt-8">
                <p className="text-center text-gray-400 mb-4">Choose Payment Method</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button type="submit" className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-[#0070BA] hover:bg-[#005ea6] transition-colors">
                        <PayPalIcon className="h-6 w-6 mr-2" /> PayPal
                    </button>
                    <button type="submit" className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-[#FF5F00] hover:bg-[#e65600] transition-colors">
                        <MasterCardIcon className="h-6 w-6 mr-2" /> MasterCard
                    </button>
                </div>
            </div>
          </form>
          <div className="mt-8 text-center">
            <p className="text-gray-400 mb-4">Have questions? Contact us directly!</p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors">
                <WhatsAppIcon className="h-6 w-6 mr-2" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;
