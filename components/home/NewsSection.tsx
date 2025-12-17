import React from 'react';
import { ChevronRight, Clock, TrendingUp } from 'lucide-react';
import Link from 'next/link';

interface NewsSectionProps {
  title: string;
  category: string;
  seeAllLink: string;
}

const NewsSection: React.FC<NewsSectionProps> = ({ title, category, seeAllLink }) => {
  const newsItems = [
    {
      id: 1,
      title: 'Major Policy Shift Announced',
      excerpt: 'Government unveils new economic stimulus package',
      time: '2h ago',
      trending: true
    },
    {
      id: 2,
      title: 'Emergency Summit Called',
      excerpt: 'Global leaders to address ongoing crisis',
      time: '4h ago',
      trending: false
    },
    {
      id: 3,
      title: 'Controversial Bill Passes',
      excerpt: 'Legislation moves forward despite opposition',
      time: '6h ago',
      trending: true
    },
    {
      id: 4,
      title: 'Diplomatic Tensions Rise',
      excerpt: 'Relations strained following recent events',
      time: '8h ago',
      trending: false
    }
  ];

  const getCategoryColor = () => {
    switch (category) {
      case 'politics': return 'bg-blue-600';
      case 'business': return 'bg-green-600';
      case 'technology': return 'bg-purple-600';
      case 'world': return 'bg-yellow-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className={`${getCategoryColor()} p-4 text-white`}>
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">{title}</h3>
          <Link 
            href={seeAllLink}
            className="flex items-center text-sm hover:opacity-90 transition-opacity"
          >
            See All
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>
      
      <div className="divide-y">
        {newsItems.map((item) => (
          <div 
            key={item.id} 
            className="p-4 hover:bg-gray-50 transition-colors group"
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className={`w-10 h-10 rounded-md ${getCategoryColor()} flex items-center justify-center text-white font-bold`}>
                  {item.id}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-semibold group-hover:text-red-600 transition-colors cursor-pointer">
                    {item.title}
                  </h4>
                  {item.trending && (
                    <TrendingUp size={14} className="text-green-500" />
                  )}
                </div>
                <p className="text-gray-600 text-sm mb-2">
                  {item.excerpt}
                </p>
                <div className="flex items-center space-x-3 text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock size={12} />
                    <span>{item.time}</span>
                  </div>
                  <span>•</span>
                  <span className="text-red-600 font-semibold cursor-pointer hover:text-red-700">
                    Read more
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t">
        <button className="w-full text-center text-gray-600 hover:text-red-600 font-semibold py-2 transition-colors">
          Load More {title} News
        </button>
      </div>
    </div>
  );
};

export default NewsSection;