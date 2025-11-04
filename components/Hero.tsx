
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-center px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0" style={{ backgroundImage: `url('https://picsum.photos/seed/desksetup/1200/800')` }}>
        <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm"></div>
      </div>
      <div className="relative z-10 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
          Elevate Your <span className="text-cyan-400">Workspace</span>
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-gray-300">
          Discover our premium 30x70 cm mouse pads, designed for ultimate performance and style.
        </p>
        <div className="mt-8">
          <a
            href="#product-grid"
            className="inline-block px-8 py-3 text-lg font-semibold text-white bg-cyan-600 rounded-lg shadow-lg hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500 transform hover:scale-105 transition-transform"
          >
            Choose Your Design
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
