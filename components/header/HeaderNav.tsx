'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

const HeaderNav: React.FC = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navItems = [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'Politics',
      href: '/politics',
      dropdown: ['Elections', 'Congress', 'White House', 'Policy']
    },
    {
      label: 'Business',
      href: '/business',
      dropdown: ['Markets', 'Tech', 'Economy', 'Energy']
    },
    {
      label: 'Technology',
      href: '/technology',
      dropdown: ['AI', 'Cybersecurity', 'Gadgets', 'Startups']
    },
    {
      label: 'Sports',
      href: '/sports',
      dropdown: ['NBA', 'NFL', 'MLB', 'Soccer']
    },
    {
      label: 'Entertainment',
      href: '/entertainment',
      dropdown: ['Movies', 'TV', 'Music', 'Celebrities']
    },
    {
      label: 'Health',
      href: '/health',
    },
    {
      label: 'Science',
      href: '/science',
    },
    {
      label: 'World',
      href: '/world',
      dropdown: ['Europe', 'Asia', 'Middle East', 'Americas']
    },
    {
      label: 'Opinion',
      href: '/opinion',
    },
    {
      label: 'More',
      href: '#',
      dropdown: ['Weather', 'Obituaries', 'Crossword', 'Classifieds']
    }
  ];

  return (
    <nav className="hidden lg:block bg-white border-t">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <ul className="flex items-center space-x-1">
            {navItems.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-gray-50 font-medium transition-colors"
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown size={16} className="ml-1" />
                  )}
                </Link>

                {/* Dropdown Menu */}
                {item.dropdown && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 w-48 bg-white shadow-lg border rounded-md py-2 z-50">
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem}
                        href={`/${item.label.toLowerCase()}/${subItem.toLowerCase().replace(' ', '-')}`}
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-red-600 transition-colors"
                      >
                        {subItem}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Trending topics */}
          <div className="flex items-center space-x-4">
            <span className="text-gray-500 text-sm">Trending:</span>
            <div className="flex space-x-2">
              {['Election 2024', 'AI Regulation', 'Climate Summit', 'NBA Finals'].map((topic) => (
                <Link
                  key={topic}
                  href={`/tag/${topic.toLowerCase().replace(' ', '-')}`}
                  className="text-sm text-red-600 hover:text-red-800 font-medium"
                >
                  #{topic}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default HeaderNav;