'use client';

import React, { useState, useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import Link from 'next/link';

interface BreakingNewsItem {
  id: string;
  headline: string;
  link: string;
  isPinned: boolean;
  timestamp: Date;
}

const BreakingNews: React.FC = () => {
  // Initial news data with pinned items first
  const initialNews: BreakingNewsItem[] = [
    {
      id: '1',
      headline: 'Major announcement expected from White House today',
      link: '/news/white-house-announcement',
      isPinned: false,
      timestamp: new Date(),
    },
    {
      id: '2',
      headline: 'Stock markets surge following Fed decision',
      link: '/business/market-update',
      isPinned: true,
      timestamp: new Date(Date.now() - 30 * 60000),
    },
    {
      id: '3',
      headline: 'Emergency response ongoing after earthquake in California',
      link: '/news/california-earthquake',
      isPinned: false,
      timestamp: new Date(Date.now() - 60 * 60000),
    },
    {
      id: '4',
      headline: 'Historic peace agreement signed in regional conflict',
      link: '/world/peace-agreement',
      isPinned: true,
      timestamp: new Date(Date.now() - 90 * 60000),
    },
    {
      id: '5',
      headline: 'Tech giant unveils revolutionary AI system',
      link: '/technology/ai-breakthrough',
      isPinned: false,
      timestamp: new Date(Date.now() - 120 * 60000),
    },
  ];

  const [newsItems, setNewsItems] = useState<BreakingNewsItem[]>(initialNews);
  const [isPaused, setIsPaused] = useState(false);

  // Sort news: pinned first, then by timestamp (newest first)
  const sortedNews = [...newsItems].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return b.timestamp.getTime() - a.timestamp.getTime();
  });

  // Get time difference
  const getTimeDiff = (timestamp: Date): string => {
    const diff = Date.now() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div 
      className="bg-red-600 text-white overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative">
        <div className="container mx-auto px-4">
          <div className="flex items-center py-2">
            {/* Breaking News Label */}
            <div className="flex items-center space-x-2 mr-6 shrink-0">
              <AlertTriangle size={18} className="animate-pulse" />
              <span className="font-bold">BREAKING NEWS</span>
            </div>

            {/* Marquee Container */}
            <div className="flex-1 overflow-hidden">
              <div 
                className="whitespace-nowrap marquee"
                style={{
                  animationDuration: `${sortedNews.length * 10}s`,
                }}
              >
                {sortedNews.map((news, index) => (
                  <React.Fragment key={news.id}>
                    <Link
                      href={news.link}
                      className="inline-block mx-8 hover:text-yellow-200 transition-colors group"
                    >
                      <span className="font-medium">
                        {news.headline}
                      </span>
                      <span className="ml-3 text-sm opacity-80">
                        {getTimeDiff(news.timestamp)}
                      </span>
                      {news.isPinned && (
                        <span className="ml-2 text-yellow-300 text-xs font-bold">
                          🔴 LIVE
                        </span>
                      )}
                    </Link>
                    
                    {/* Separator between news items */}
                    {index < sortedNews.length - 1 && (
                      <span className="inline-block w-8 text-center">•</span>
                    )}
                  </React.Fragment>
                ))}
                
                {/* Duplicate for seamless loop */}
                {sortedNews.map((news, index) => (
                  <React.Fragment key={`${news.id}-dup`}>
                    <Link
                      href={news.link}
                      className="inline-block mx-8 hover:text-yellow-200 transition-colors group"
                    >
                      <span className="font-medium">
                        {news.headline}
                      </span>
                      <span className="ml-3 text-sm opacity-80">
                        {getTimeDiff(news.timestamp)}
                      </span>
                      {news.isPinned && (
                        <span className="ml-2 text-yellow-300 text-xs font-bold">
                          🔴 LIVE
                        </span>
                      )}
                    </Link>
                    
                    {index < sortedNews.length - 1 && (
                      <span className="inline-block w-8 text-center">•</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BreakingNews;