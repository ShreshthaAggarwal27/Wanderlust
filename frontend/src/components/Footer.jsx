import React from 'react'

const Footer = () => {
    return (
      <footer className="bg-gray-900 text-white py-6 mt-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm">&copy; {new Date().getFullYear()} WanderLust. All rights reserved.</p>
          <div className="flex justify-center mt-4 space-x-6">
            <a href="/privacy-policy" className="hover:text-gray-400 transition">Privacy Policy</a>
            <a href="/terms-of-service" className="hover:text-gray-400 transition">Terms of Service</a>
            <a href="/contact" className="hover:text-gray-400 transition">Contact Us</a>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;
  