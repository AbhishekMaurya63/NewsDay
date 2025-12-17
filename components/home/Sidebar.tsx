import React from 'react';
import { TrendingUp, Clock, Users, Award, Zap, BarChart } from 'lucide-react';

const Sidebar: React.FC = () => {
  const trendingTopics = [
    { tag: '#Election2024', tweets: '45.2K', trend: 'up' },
    { tag: '#ClimateAction', tweets: '38.7K', trend: 'up' },
    { tag: '#TechInnovation', tweets: '32.1K', trend: 'steady' },
    { tag: '#MarketCrash', tweets: '28.9K', trend: 'down' },
    { tag: '#SportsUpdate', tweets: '25.4K', trend: 'up' },
    { tag: '#HealthAlert', tweets: '21.8K', trend: 'up' },
  ];

  const mostRead = [
    { title: 'Secret Documents Leaked', reads: '2.1M' },
    { title: 'Celebrity Scandal Exposed', reads: '1.8M' },
    { title: 'Economic Crisis Warning', reads: '1.5M' },
    { title: 'Medical Breakthrough Announced', reads: '1.3M' },
    { title: 'Sports Championship Results', reads: '1.1M' },
  ];

  const liveEvents = [
    { event: 'Press Conference: White House', time: 'LIVE NOW', viewers: '45K' },
    { event: 'Stock Market Opening', time: 'Starting in 15 min', viewers: '32K' },
    { event: 'Sports Championship', time: 'Starting in 1 hour', viewers: '128K' },
  ];

  return (
    <div className="space-y-6">
      {/* Trending Now */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-2 mb-4">
          <TrendingUp className="text-red-600" />
          <h3 className="text-lg font-bold">Trending Now</h3>
        </div>
        <div className="space-y-4">
          {trendingTopics.map((topic, index) => (
            <div key={topic.tag} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-md transition-colors">
              <div className="flex items-center space-x-3">
                <span className="text-gray-500 font-bold">{index + 1}</span>
                <div>
                  <p className="font-semibold cursor-pointer hover:text-red-600 transition-colors">
                    {topic.tag}
                  </p>
                  <p className="text-sm text-gray-500">{topic.tweets} mentions</p>
                </div>
              </div>
              <div className={`px-2 py-1 rounded text-xs font-semibold ${
                topic.trend === 'up' ? 'bg-green-100 text-green-800' :
                topic.trend === 'down' ? 'bg-red-100 text-red-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {topic.trend === 'up' ? '↑ Trending' : 
                 topic.trend === 'down' ? '↓ Declining' : '→ Steady'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Most Read Articles */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-2 mb-4">
          <BarChart className="text-blue-600" />
          <h3 className="text-lg font-bold">Most Read Today</h3>
        </div>
        <div className="space-y-4">
          {mostRead.map((article, index) => (
            <div key={article.title} className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm mb-1 hover:text-red-600 transition-colors cursor-pointer">
                  {article.title}
                </h4>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <Users size={12} />
                  <span>{article.reads} reads</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Events */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Zap className="text-yellow-600" />
          <h3 className="text-lg font-bold">Live Events</h3>
        </div>
        <div className="space-y-4">
          {liveEvents.map((event) => (
            <div key={event.event} className="p-3 border rounded-lg hover:border-red-300 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-sm">{event.event}</h4>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                  event.time.includes('LIVE') ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                }`}>
                  {event.time}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center space-x-1">
                  <Users size={12} />
                  <span>{event.viewers} watching</span>
                </div>
                <button className="text-red-600 hover:text-red-700 font-semibold text-sm">
                  Watch →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold mb-4">NewsDay Stats</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold">24/7</div>
            <div className="text-sm text-blue-200">News Coverage</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">150+</div>
            <div className="text-sm text-blue-200">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">2.5M+</div>
            <div className="text-sm text-blue-200">Daily Readers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">50+</div>
            <div className="text-sm text-blue-200">Awards Won</div>
          </div>
        </div>
      </div>

      {/* Advertisement Slot */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg p-6 text-center">
        <h4 className="font-bold mb-2">Advertisement</h4>
        <p className="text-sm text-gray-300 mb-4">Your brand here</p>
        <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md font-semibold transition-colors">
          Advertise With Us
        </button>
      </div>
    </div>
  );
};

export default Sidebar;