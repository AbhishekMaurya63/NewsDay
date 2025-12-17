'use client';

import React, { useState } from 'react';
import { Send } from 'lucide-react';

const FooterNewsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribing email:', email);
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-2">Stay Informed</h3>
      <p className="text-gray-400 text-sm mb-4">
        Get daily news updates and exclusive content delivered to your inbox.
      </p>
      
      {subscribed ? (
        <div className="bg-green-900 text-green-200 p-3 rounded-md text-sm">
          Thank you for subscribing! Check your email to confirm.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="privacy"
              className="rounded border-gray-600 bg-gray-700 text-red-500 focus:ring-red-500 focus:ring-offset-gray-900"
              required
            />
            <label htmlFor="privacy" className="text-gray-400 text-xs">
              I agree to the privacy policy
            </label>
          </div>
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-md transition-colors flex items-center justify-center space-x-2"
          >
            <Send size={16} />
            <span>Subscribe</span>
          </button>
        </form>
      )}
      
      <div className="mt-4">
        <p className="text-gray-500 text-xs">
          By subscribing, you consent to receive NewsDay newsletters and promotions.
          You may unsubscribe at any time.
        </p>
      </div>
    </div>
  );
};

export default FooterNewsletter;