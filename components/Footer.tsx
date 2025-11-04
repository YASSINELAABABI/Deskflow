
import React from 'react';
import { WHATSAPP_LINK } from '../constants';
import WhatsAppIcon from './icons/WhatsAppIcon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-gray-400 mb-4 md:mb-0">&copy; {new Date().getFullYear()} DeskFlow. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center">
              <WhatsAppIcon className="h-5 w-5 mr-2" />
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
