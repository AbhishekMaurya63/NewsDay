'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Clock, 
  TrendingUp, 
  Play, 
  ChevronRight, 
  Share2, 
  Bookmark,
  ExternalLink,
  Loader2,
  ArrowUp
} from 'lucide-react';
import FeaturedNews from '@/components/home/FeaturedNews';
import NewsSection from '@/components/home/NewsSection';
import Sidebar from '@/components/home/Sidebar';
import LiveFeed from '@/components/home/LiveFeed';
import MultimediaSection from '@/components/home/MultimediaSection';
import NewsletterBanner from '@/components/home/NewsletterBanner';
import { formatDate } from '@/types/date';

// Mock data - In production, this would come from an API
const initialNews = [
  {
    id: 1,
    title: 'Global Summit Addresses Climate Change Crisis',
    excerpt: 'World leaders gather to discuss ambitious carbon reduction targets amid growing environmental concerns.',
    category: 'Politics',
    author: 'Sarah Johnson',
    date: '2024-01-15T10:30:00Z',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=800&auto=format&fit=crop',
    isBreaking: true,
    isExclusive: true,
    views: '125K',
    comments: 342
  },
  // ... more initial news items
];

export default function HomePage() {
  const [news, setNews] = useState(initialNews);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const observer = useRef<IntersectionObserver>();
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Smooth scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Load more news
  const loadMoreNews = useCallback(async () => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newNews = Array.from({ length: 6 }, (_, i) => ({
      id: news.length + i + 1,
      title: `Latest News Update ${news.length + i + 1}`,
      excerpt: 'Breaking news coverage and in-depth analysis from our global network of journalists.',
      category: i % 3 === 0 ? 'Business' : i % 3 === 1 ? 'Technology' : 'World',
      author: 'NewsDay Staff',
      date: new Date(Date.now() - i * 3600000).toISOString(),
      readTime: `${3 + (i % 3)} min read`,
      image: `https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=800&auto=format&fit=crop&${i}`,
      isBreaking: i === 0,
      isExclusive: i === 1,
      views: `${Math.floor(Math.random() * 100)}K`,
      comments: Math.floor(Math.random() * 100)
    }));

    setNews(prev => [...prev, ...newNews]);
    setPage(prev => prev + 1);
    setHasMore(page < 5); // Simulate finite content
    setLoading(false);
  }, [loading, hasMore, page, news.length]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    if (!loadMoreRef.current) return;

    observer.current = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore) {
          loadMoreNews();
        }
      },
      { threshold: 0.5 }
    );

    observer.current.observe(loadMoreRef.current);

    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [loadMoreNews, hasMore]);

  // Show scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 1000);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="font-bold">LIVE</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Clock size={16} />
                <span>Updated Just Now</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 hover:text-red-300 transition-colors">
                <TrendingUp size={18} />
                <span>Trending</span>
              </button>
              <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md font-semibold flex items-center space-x-2 transition-colors">
                <Play size={18} />
                <span>Watch Live</span>
              </button>
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Stay Informed with 
            <span className="text-red-400 ml-2">Breaking News</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mb-8">
            Comprehensive coverage of global events, politics, business, technology, and more.
            Trusted by millions worldwide.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Main News */}
          <div className="lg:col-span-8 space-y-8">
            <FeaturedNews />
            
            {/* Breaking News Banner */}
            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">BREAKING</h3>
                  <p className="text-gray-700 mt-2">
                    Major announcement expected from Federal Reserve regarding interest rates.
                    Markets react with volatility.
                  </p>
                </div>
                <button className="bg-red-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-red-700 transition-colors">
                  Follow Updates
                </button>
              </div>
            </div>

            {/* News Sections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <NewsSection 
                title="Politics"
                category="politics"
                seeAllLink="/politics"
              />
              <NewsSection 
                title="Business"
                category="business"
                seeAllLink="/business"
              />
              <NewsSection 
                title="Technology"
                category="technology"
                seeAllLink="/technology"
              />
              <NewsSection 
                title="World"
                category="world"
                seeAllLink="/world"
              />
            </div>

            {/* Live Feed Section */}
            <LiveFeed />

            {/* Multimedia Section */}
            <MultimediaSection />

            {/* Infinite Scroll News Feed */}
            <div className="mt-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Latest Updates</h2>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Sort by:</span>
                  <select className="border rounded-md px-3 py-1 text-sm">
                    <option>Latest</option>
                    <option>Most Viewed</option>
                    <option>Trending</option>
                  </select>
                </div>
              </div>

              <div className="space-y-6">
                {news.map((item) => (
                  <article 
                    key={item.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              item.category === 'Politics' ? 'bg-blue-100 text-blue-800' :
                              item.category === 'Business' ? 'bg-green-100 text-green-800' :
                              item.category === 'Technology' ? 'bg-purple-100 text-purple-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {item.category}
                            </span>
                            {item.isBreaking && (
                              <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold">
                                BREAKING
                              </span>
                            )}
                            {item.isExclusive && (
                              <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-semibold">
                                EXCLUSIVE
                              </span>
                            )}
                            <span className="text-gray-500 text-sm">
                              {formatDate(item.date)}
                            </span>
                          </div>
                          
                          <h3 className="text-xl font-bold mb-3 hover:text-red-600 transition-colors cursor-pointer">
                            {item.title}
                          </h3>
                          
                          <p className="text-gray-600 mb-4">
                            {item.excerpt}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>By {item.author}</span>
                              <span>•</span>
                              <span>{item.readTime}</span>
                              <span>•</span>
                              <span>{item.views} views</span>
                              <span>•</span>
                              <span>{item.comments} comments</span>
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              <button className="p-2 hover:bg-gray-100 rounded-md transition-colors" title="Share">
                                <Share2 size={18} />
                              </button>
                              <button className="p-2 hover:bg-gray-100 rounded-md transition-colors" title="Bookmark">
                                <Bookmark size={18} />
                              </button>
                              <button className="flex items-center space-x-1 text-red-600 hover:text-red-700 font-semibold">
                                <span>Read Full</span>
                                <ChevronRight size={16} />
                              </button>
                            </div>
                          </div>
                        </div>
                        
                        <div className="ml-6 w-32 h-32 flex-shrink-0">
                          <div className="w-full h-full bg-gray-200 rounded-md overflow-hidden relative">
                            <img 
                              src={item.image} 
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Load More Trigger */}
              <div ref={loadMoreRef} className="py-8">
                {loading && (
                  <div className="flex justify-center items-center space-x-3">
                    <Loader2 className="animate-spin text-red-600" size={24} />
                    <span className="text-gray-600">Loading more news...</span>
                  </div>
                )}
                
                {!hasMore && !loading && (
                  <div className="text-center py-8 border-t">
                    <p className="text-gray-600">You've reached the end of today's news</p>
                    <button 
                      onClick={() => window.location.reload()}
                      className="mt-4 text-red-600 hover:text-red-700 font-semibold"
                    >
                      Refresh for latest updates
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-4">
            <Sidebar />
          </div>
        </div>
      </div>

      {/* Newsletter Banner */}
      <NewsletterBanner />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-110 z-50"
          aria-label="Scroll to top"
        >
          <ArrowUp size={24} />
        </button>
      )}

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl">
            <div className="flex items-center space-x-3">
              <Loader2 className="animate-spin text-red-600" size={32} />
              <div>
                <p className="font-semibold">Loading Latest News</p>
                <p className="text-sm text-gray-600">Please wait...</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}