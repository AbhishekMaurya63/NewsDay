import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, Linkedin, Rss, MessageSquare } from 'lucide-react';

const FooterSocial: React.FC = () => {
  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: 'https://facebook.com/newsday', color: 'hover:text-blue-500' },
    { icon: Twitter, label: 'Twitter', href: 'https://twitter.com/newsday', color: 'hover:text-blue-400' },
    { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/newsday', color: 'hover:text-pink-500' },
    { icon: Youtube, label: 'YouTube', href: 'https://youtube.com/newsday', color: 'hover:text-red-500' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/company/newsday', color: 'hover:text-blue-700' },
    { icon: Rss, label: 'RSS', href: '/rss', color: 'hover:text-orange-500' },
    { icon: MessageSquare, label: 'Feedback', href: '/feedback', color: 'hover:text-green-500' },
  ];

  const partners = [
    { name: 'Associated Press', href: 'https://ap.org' },
    { name: 'Reuters', href: 'https://reuters.com' },
    { name: 'Bloomberg', href: 'https://bloomberg.com' },
    { name: 'The New York Times', href: 'https://nytimes.com' },
    { name: 'Washington Post', href: 'https://washingtonpost.com' },
  ];

  return (
    <div className="space-y-6">
      {/* Social media */}
      <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div>
          <h4 className="text-lg font-semibold mb-3">Follow Us</h4>
          <div className="flex items-center space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-gray-400 ${social.color} transition-colors p-2 rounded-full hover:bg-gray-800`}
                aria-label={social.label}
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Language selector */}
        <div className="flex items-center space-x-4">
          <span className="text-gray-400">Language:</span>
          <select className="bg-gray-800 border border-gray-700 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500">
            <option>English</option>
            <option>Español</option>
            <option>Français</option>
            <option>中文</option>
          </select>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-800 pt-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Partners */}
          <div>
            <h5 className="text-gray-400 text-sm mb-2">News Partners</h5>
            <div className="flex flex-wrap gap-4">
              {partners.map((partner) => (
                <a
                  key={partner.name}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white text-sm transition-colors"
                >
                  {partner.name}
                </a>
              ))}
            </div>
          </div>

          {/* Awards/Recognitions */}
          <div className="text-right">
            <div className="flex items-center justify-end space-x-4">
              <div className="text-center">
                <div className="text-yellow-400 font-bold text-xl">5x</div>
                <div className="text-gray-400 text-xs">Pulitzer Winner</div>
              </div>
              <div className="text-center">
                <div className="text-green-400 font-bold text-xl">A+</div>
                <div className="text-gray-400 text-xs">Media Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterSocial;