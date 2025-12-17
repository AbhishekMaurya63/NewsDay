import React from 'react';
import { Play, Share2, Bookmark, ExternalLink } from 'lucide-react';
import { formatDate } from '@/types/date';

const FeaturedNews: React.FC = () => {
  const featuredArticles = [
    {
      id: 1,
      title: 'Historic Peace Agreement Signed After Decades of Conflict',
      excerpt: 'Global leaders celebrate unprecedented diplomatic breakthrough in regional dispute resolution.',
      category: 'World',
      author: 'Michael Chen',
      date: '2024-01-15T08:00:00Z',
      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&auto=format&fit=crop',
      isLive: true,
      views: '2.5M',
      priority: 'primary'
    },
    {
      id: 2,
      title: 'Tech Giant Unveils Revolutionary AI Assistant',
      excerpt: 'New artificial intelligence system promises to transform daily productivity and communication.',
      category: 'Technology',
      author: 'Emma Rodriguez',
      date: '2024-01-15T09:30:00Z',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w-800&auto=format&fit=crop',
      isExclusive: true,
      views: '1.8M',
      priority: 'secondary'
    },
    {
      id: 3,
      title: 'Stock Markets Reach All-Time High Amid Economic Optimism',
      excerpt: 'Global indices surge as investor confidence grows following positive economic indicators.',
      category: 'Business',
      author: 'David Wilson',
      date: '2024-01-15T11:15:00Z',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop',
      isBreaking: true,
      views: '1.2M',
      priority: 'secondary'
    }
  ];

  const primary = featuredArticles.find(a => a.priority === 'primary');
  const secondary = featuredArticles.filter(a => a.priority === 'secondary');

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-6 border-b">
        <h2 className="text-2xl font-bold flex items-center">
          <span className="text-red-600 mr-2">✦</span>
          Featured Stories
          <span className="ml-4 text-sm font-normal text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
            Editor's Picks
          </span>
        </h2>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
        {/* Primary Featured Article */}
        {primary && (
          <div className="lg:col-span-2 border-r">
            <div className="relative h-96 overflow-hidden">
              <img 
                src={primary.image} 
                alt={primary.title}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="px-3 py-1 bg-red-600 text-white rounded-full text-sm font-semibold">
                      {primary.category}
                    </span>
                    {primary.isLive && (
                      <span className="flex items-center space-x-1 px-3 py-1 bg-black text-white rounded-full text-sm font-semibold">
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                        <span>LIVE</span>
                      </span>
                    )}
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">
                    {primary.title}
                  </h3>
                  <p className="text-gray-200 mb-6 text-lg">
                    {primary.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-white">
                      <p className="font-semibold">{primary.author}</p>
                      <p className="text-sm text-gray-300">
                        {formatDate(primary.date)} • {primary.views} views
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
                        <Share2 size={20} className="text-white" />
                      </button>
                      <button className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
                        <Bookmark size={20} className="text-white" />
                      </button>
                      <button className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md font-semibold transition-colors">
                        <span>Read Full Story</span>
                        <ExternalLink size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Secondary Featured Articles */}
        <div className="divide-y">
          {secondary.map((article) => (
            <div key={article.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-32 h-32">
                  <div className="relative w-full h-full rounded-md overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                    {article.isExclusive && (
                      <div className="absolute top-2 left-2 bg-purple-600 text-white px-2 py-1 rounded text-xs font-bold">
                        EXCLUSIVE
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      article.category === 'Technology' ? 'bg-purple-100 text-purple-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {article.category}
                    </span>
                    {article.isBreaking && (
                      <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs font-semibold">
                        BREAKING
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-lg mb-2 hover:text-red-600 transition-colors cursor-pointer">
                    {article.title}
                  </h4>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{article.author}</span>
                    <span>{article.views} views</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedNews;