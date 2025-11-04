import React, { useState } from 'react';
import CloseIcon from './icons/CloseIcon';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  if (!isOpen) return null;

  const handleRegister = (e: React.FormEvent) => {
      e.preventDefault();
      console.log("Registration attempt");
      // Mock registration logic
      alert("Registration successful! (Demo)");
      onClose();
  }

  const handleLogin = (e: React.FormEvent) => {
      e.preventDefault();
      console.log("Login attempt");
      // Mock login logic
      alert("Login successful! (Demo)");
      onClose();
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 transition-opacity" onClick={onClose}>
      <div className="relative bg-gray-800 rounded-lg shadow-xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <CloseIcon className="h-6 w-6" />
        </button>
        
        <div className="p-8">
            <div className="flex border-b border-gray-700 mb-6">
                <button 
                    onClick={() => setActiveTab('login')} 
                    className={`flex-1 py-2 text-lg font-semibold transition-colors ${activeTab === 'login' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-400 hover:text-white'}`}>
                    Login
                </button>
                <button 
                    onClick={() => setActiveTab('register')} 
                    className={`flex-1 py-2 text-lg font-semibold transition-colors ${activeTab === 'register' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-400 hover:text-white'}`}>
                    Register
                </button>
            </div>

            {activeTab === 'login' ? (
                <form onSubmit={handleLogin}>
                    <h2 className="text-2xl font-bold text-center text-white mb-6">Welcome Back</h2>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="login-email" className="block text-sm font-medium text-gray-300">Email</label>
                            <input type="email" id="login-email" required className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500" />
                        </div>
                        <div>
                            {/* Fix: Moved 'required' attribute from label to input */}
                            <label htmlFor="login-password" className="block text-sm font-medium text-gray-300">Password</label>
                            <input type="password" id="login-password" required className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500" />
                        </div>
                    </div>
                    <button type="submit" className="w-full mt-6 bg-cyan-600 text-white font-bold py-2 px-4 rounded-md hover:bg-cyan-500 transition-colors">Login</button>
                </form>
            ) : (
                <form onSubmit={handleRegister}>
                    <h2 className="text-2xl font-bold text-center text-white mb-6">Create Account</h2>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="register-name" className="block text-sm font-medium text-gray-300">Full Name</label>
                            <input type="text" id="register-name" required className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500" />
                        </div>
                        <div>
                            <label htmlFor="register-email" className="block text-sm font-medium text-gray-300">Email</label>
                            <input type="email" id="register-email" required className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500" />
                        </div>
                        <div>
                            {/* Fix: Moved 'required' attribute from label to input */}
                            <label htmlFor="register-password" className="block text-sm font-medium text-gray-300">Password</label>
                            <input type="password" id="register-password" required className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500" />
                        </div>
                    </div>
                    <button type="submit" className="w-full mt-6 bg-cyan-600 text-white font-bold py-2 px-4 rounded-md hover:bg-cyan-500 transition-colors">Register</button>
                </form>
            )}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;