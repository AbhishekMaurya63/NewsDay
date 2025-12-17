'use client';

import React, { useState } from 'react';
import { Mail, Check, X } from 'lucide-react';

const NewsletterBanner: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 5000);
    }
  };

  if (!showBanner) return null;

  return (
    <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-2/3 mb-8 lg:mb-0">
            <div className="flex items-center space-x-3 mb-4">
              <Mail size={32} className="text-yellow-400" />
              <h2 className="text-3xl font-bold">Never Miss a Story</h2>
            </div>
            <p className="text-xl text-gray-200 mb-6">
              Get daily breaking news, exclusive interviews, and in-depth analysis 
              delivered straight to your inbox. Join over 2 million informed readers.
            </p>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <Check size={16} className="text-green-400" />
                <span>No spam, ever</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check size={16} className="text-green-400" />
                <span>Unsubscribe anytime</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check size={16} className="text-green-400" />
                <span>Free access to premium content</span>
              </div>
            </div>
          </div>

          <div className="lg:w-1/3 w-full">
            {subscribed ? (
              <div className="bg-green-900 text-green-200 p-6 rounded-lg shadow-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <Check size={24} className="text-green-400" />
                  <h3 className="text-xl font-bold">Successfully Subscribed!</h3>
                </div>
                <p>Thank you for joining our newsletter. Check your email for confirmation.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white text-gray-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold mb-4">Sign Up Now</h3>
                <div className="space-y-4">
                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <select className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
                      <option>Daily Digest</option>
                      <option>Breaking News Alerts</option>
                      <option>Weekly Recap</option>
                      <option>All Updates</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                  >
                    Subscribe Now
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-4">
                  By subscribing, you agree to our Privacy Policy and Terms of Service.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
      
      <button
        onClick={() => setShowBanner(false)}
        className="absolute top-4 right-4 text-gray-300 hover:text-white"
        aria-label="Close newsletter banner"
      >
        <X size={24} />
      </button>
    </div>
  );
};

export default NewsletterBanner;