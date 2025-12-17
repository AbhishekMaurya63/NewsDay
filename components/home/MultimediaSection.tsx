import React from 'react';
import { Play, Image, Headphones, Video, ChevronRight } from 'lucide-react';

const MultimediaSection: React.FC = () => {
  const multimediaItems = [
    {
      type: 'video',
      title: 'Exclusive Interview with World Leader',
      duration: '12:45',
      views: '1.2M',
      thumbnail: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=800&auto=format&fit=crop',
      category: 'Politics'
    },
    {
      type: 'gallery',
      title: 'Photos: Historic Event Unfolds',
      count: '24 photos',
      views: '890K',
      thumbnail: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&auto=format&fit=crop',
      category: 'World'
    },
    {
      type: 'podcast',
      title: 'Daily News Brief: Morning Edition',
      duration: '28:30',
      listeners: '345K',
      thumbnail: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&auto=format&fit=crop',
      category: 'News'
    },
    {
      type: 'documentary',
      title: 'Climate Change: The Facts',
      duration: '45:20',
      views: '2.1M',
      thumbnail: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&auto=format&fit=crop',
      category: 'Science'
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="text-white" size={20} />;
      case 'gallery': return <Image className="text-white" size={20} />;
      case 'podcast': return <Headphones className="text-white" size={20} />;
      case 'documentary': return <Video className="text-white" size={20} />;
      default: return <Play className="text-white" size={20} />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-6 border-b">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold flex items-center">
            <Video className="mr-3 text-red-600" size={28} />
            Multimedia
          </h2>
          <button className="text-red-600 hover:text-red-700 font-semibold flex items-center">
            View All Media
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
        {multimediaItems.map((item, index) => (
          <div 
            key={index} 
            className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={item.thumbnail} 
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-red-600 text-white rounded-full text-xs font-semibold">
                    {item.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="w-12 h-12 bg-black/70 rounded-full flex items-center justify-center backdrop-blur-sm">
                    {getIcon(item.type)}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-white">
              <h3 className="font-bold text-lg mb-2 group-hover:text-red-600 transition-colors cursor-pointer">
                {item.title}
              </h3>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div>
                  {item.type === 'podcast' ? (
                    <span>{item.duration} • {item.listeners} listeners</span>
                  ) : (
                    <span>{item.duration} • {item.views} views</span>
                  )}
                </div>
                <span className="font-semibold">
                  {item.type === 'gallery' ? item.count : 'Watch Now'}
                </span>
              </div>
            </div>
            
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-red-500 rounded-lg transition-colors pointer-events-none"></div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-gray-50 border-t">
        <div className="flex items-center justify-center space-x-6">
          <button className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors">
            <Play size={20} />
            <span>Live TV</span>
          </button>
          <button className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors">
            <Headphones size={20} />
            <span>Podcasts</span>
          </button>
          <button className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors">
            <Image size={20} />
            <span>Photo Galleries</span>
          </button>
          <button className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors">
            <Video size={20} />
            <span>Video Archive</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MultimediaSection;