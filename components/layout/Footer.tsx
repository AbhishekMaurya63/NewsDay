import React from 'react';
import Link from 'next/link';
import { Newspaper, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Linkedin, Rss } from 'lucide-react';
import FooterLinks from '../footer/FooterLinks';
import FooterNewsletter from '../footer/FooterNewsletter';
import FooterMobileApps from '../footer/FooterMobileApps';
import FooterSocial from '../footer/FooterSocial';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Brand and description */}
          <div className="lg:col-span-4">
            <div className="mb-6">
              <Link href="/" className="flex items-center space-x-2">
                <Newspaper className="text-red-500" size={32} />
                <div>
                  <h2 className="text-3xl font-bold">NewsDay</h2>
                  <p className="text-gray-400 text-sm">Trusted Journalism Since 1995</p>
                </div>
              </Link>
            </div>
            
            <p className="text-gray-300 mb-6">
              NewsDay delivers breaking news, in-depth analysis, and compelling stories 
              from around the globe. Our commitment to journalistic integrity ensures 
              you get the news you need to stay informed.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail size={18} />
                <span>contact@newsday.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone size={18} />
                <span>1-800-NEWSDAY</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin size={18} />
                <span>123 Journalism Ave, New York, NY 10001</span>
              </div>
            </div>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-5">
            <FooterLinks />
          </div>

          {/* Newsletter and apps */}
          <div className="lg:col-span-3">
            <div className="space-y-8">
              <FooterNewsletter />
              <FooterMobileApps />
            </div>
          </div>
        </div>

        {/* Social media and partnerships */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <FooterSocial />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-gray-950 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              © {currentYear} NewsDay Media Group. All rights reserved.
            </div>

            {/* Legal links */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-white transition-colors">
                Cookie Policy
              </Link>
              <Link href="/accessibility" className="text-gray-400 hover:text-white transition-colors">
                Accessibility
              </Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-white transition-colors">
                Sitemap
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-xs font-bold">✓</span>
                </div>
                <span className="text-gray-400 text-sm">Verified News Source</span>
              </div>
            </div>
          </div>

          {/* Additional disclaimer */}
          <div className="mt-6 text-center">
            <p className="text-gray-500 text-xs max-w-4xl mx-auto">
              NewsDay is committed to responsible journalism. We adhere to the Society 
              of Professional Journalists Code of Ethics. All content is fact-checked 
              and reviewed by our editorial team. For corrections, please contact our 
              editorial department.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;