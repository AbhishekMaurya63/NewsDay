'use client';

import React, { useState, useEffect } from 'react';
import { Radio, MessageSquare, Send, ThumbsUp, Eye } from 'lucide-react';

const LiveFeed: React.FC = () => {
  const [messages, setMessages] = useState([
    { id: 1, user: 'JohnD', text: 'Breaking news coming in from Tokyo!', time: 'Just now', likes: 42 },
    { id: 2, user: 'NewsBot', text: 'Markets opening strong today', time: '1 min ago', likes: 28 },
    { id: 3, user: 'SarahM', text: 'Anyone watching the live press conference?', time: '2 min ago', likes: 15 },
    { id: 4, user: 'GlobalView', text: 'Important developments in climate talks', time: '3 min ago', likes: 31 },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isLive, setIsLive] = useState(true);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const newMsg = {
        id: messages.length + 1,
        user: 'You',
        text: newMessage,
        time: 'Just now',
        likes: 0
      };
      setMessages(prev => [newMsg, ...prev]);
      setNewMessage('');
    }
  };

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const randomUsers = ['NewsEnthusiast', 'GlobalCitizen', 'FinanceWatch', 'TechGuru'];
      const randomMessages = [
        'Latest updates are coming in fast!',
        'This is developing into a major story',
        'Check the live coverage on channel 5',
        'Important announcement expected shortly'
      ];
      
      const randomMsg = {
        id: Date.now(),
        user: randomUsers[Math.floor(Math.random() * randomUsers.length)],
        text: randomMessages[Math.floor(Math.random() * randomMessages.length)],
        time: 'Just now',
        likes: Math.floor(Math.random() * 20)
      };
      
      setMessages(prev => [randomMsg, ...prev.slice(0, 9)]);
    }, 15000);

    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-red-600 to-red-700 p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${isLive ? 'animate-pulse bg-white' : 'bg-gray-300'}`}></div>
            <Radio size={20} />
            <h2 className="text-xl font-bold">Live News Feed</h2>
          </div>
          <div className="flex items-center space-x-2">
            <Eye size={18} />
            <span className="font-semibold">1,245 watching</span>
          </div>
        </div>
      </div>

      <div className="p-4 border-b">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {['All', 'Breaking', 'Markets', 'Politics', 'Sports', 'Tech'].map((tag) => (
            <button
              key={tag}
              className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 font-medium whitespace-nowrap transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="h-96 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center font-bold">
                  {msg.user.charAt(0)}
                </div>
                <div>
                  <span className="font-semibold">{msg.user}</span>
                  <span className="text-sm text-gray-500 ml-2">{msg.time}</span>
                </div>
              </div>
              <button className="flex items-center space-x-1 text-gray-500 hover:text-red-600 transition-colors">
                <ThumbsUp size={16} />
                <span className="text-sm">{msg.likes}</span>
              </button>
            </div>
            <p className="text-gray-800">{msg.text}</p>
          </div>
        ))}
      </div>

      <div className="p-4 border-t">
        <div className="flex items-center space-x-3">
          <div className="flex-1">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Join the conversation..."
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
          </div>
          <button
            onClick={handleSendMessage}
            className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
        <div className="flex items-center justify-between mt-3 text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <MessageSquare size={16} />
            <span>{messages.length} messages</span>
          </div>
          <button
            onClick={() => setIsLive(!isLive)}
            className="flex items-center space-x-2"
          >
            <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-green-500' : 'bg-gray-400'}`}></div>
            <span>{isLive ? 'Live Updates ON' : 'Live Updates OFF'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveFeed;