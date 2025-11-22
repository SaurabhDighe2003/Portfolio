import React from 'react';
import { Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <div className="mt-4 text-xs text-gray-500">
            <p>Built with React.js, Tailwind CSS, and Framer Motion</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;