import React from 'react';
import Link from 'next/link';
import { Search, Menu, User, Bell, ChevronDown } from 'lucide-react';
import { format } from 'date-fns';
import HeaderNav from '../header/HeaderNav';
import TopBar from '../header/TopBar';
import BreakingNews from '../header/BreakingNews';

const Header: React.FC = () => {
  const currentDate = new Date();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top bar with date and user actions */}
      <TopBar date={currentDate} />
      
      {/* Breaking news ticker */}
      <BreakingNews />
      
      {/* Main header */}
      <div className="border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo section */}
            <div className="flex items-center space-x-2">
              <button className="lg:hidden p-2 hover:bg-gray-100 rounded-md">
                <Menu size={24} />
              </button>
              <Link href="/" className="flex flex-col">
                <h1 className="text-3xl font-bold text-red-600 tracking-tight">
                  NewsDay
                </h1>
                <span className="text-xs text-gray-600 font-medium">
                  Trusted Journalism Since 1995
                </span>
              </Link>
            </div>

            {/* Live TV/Radio badge */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="font-semibold text-gray-800">LIVE</span>
              </div>
              <div className="relative">
                <button className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-red-700 transition-colors">
                  Watch Live TV
                </button>
              </div>
            </div>

            {/* User actions and search */}
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative hidden md:block">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search news..."
                    className="w-64 px-4 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                </div>
              </div>

              {/* Mobile search */}
              <button className="md:hidden p-2 hover:bg-gray-100 rounded-md">
                <Search size={22} />
              </button>

              {/* Notifications */}
              <button className="relative p-2 hover:bg-gray-100 rounded-md">
                <Bell size={22} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* User */}
              <button className="flex items-center space-x-1 p-2 hover:bg-gray-100 rounded-md">
                <User size={22} />
                <ChevronDown size={16} />
              </button>

              {/* Subscribe button */}
              <button className="hidden lg:block bg-black text-white px-6 py-2 rounded-md font-semibold hover:bg-gray-800 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <HeaderNav />
    </header>
  );
};

export default Header;