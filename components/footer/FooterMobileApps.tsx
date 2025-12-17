import React from 'react';
import { Smartphone, Apple } from 'lucide-react';
import { FaGooglePlay } from "react-icons/fa";
const FooterMobileApps: React.FC = () => {
  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-4">
        <Smartphone className="text-red-500" />
        <h3 className="text-lg font-semibold">Mobile Apps</h3>
      </div>
      
      <p className="text-gray-400 text-sm mb-4">
        Download our app for breaking news alerts, offline reading, and personalized feeds.
      </p>
      
      <div className="space-y-3">
        <a
          href="https://apps.apple.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between bg-gray-900 hover:bg-gray-800 p-3 rounded-md transition-colors group"
        >
          <div className="flex items-center space-x-3">
            <div className="bg-black p-2 rounded">
              <Apple size={20} />
            </div>
            <div>
              <div className="text-sm text-gray-300">Download on the</div>
              <div className="font-semibold">App Store</div>
            </div>
          </div>
          <div className="text-gray-400 group-hover:text-white">→</div>
        </a>
        
        <a
          href="https://play.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between bg-gray-900 hover:bg-gray-800 p-3 rounded-md transition-colors group"
        >
          <div className="flex items-center space-x-3">
            <div className="bg-black p-2 rounded">
              <FaGooglePlay size={20} />
            </div>
            <div>
              <div className="text-sm text-gray-300">Get it on</div>
              <div className="font-semibold">Google Play</div>
            </div>
          </div>
          <div className="text-gray-400 group-hover:text-white">→</div>
        </a>
      </div>
    </div>
  );
};

export default FooterMobileApps;