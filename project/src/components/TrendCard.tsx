import React from 'react';
import { TrendingUp, TrendingDown, Users, Clock, ArrowRight } from 'lucide-react';
import { Trend } from '../types';

interface TrendCardProps {
  trend: Trend;
  onClick: () => void;
}

export const TrendCard: React.FC<TrendCardProps> = ({ trend, onClick }) => {
  const isGrowthPositive = trend.growth > 0;
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600';
      case 'negative': return 'text-red-600';
      default: return 'text-yellow-600';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      Technology: 'bg-blue-100 text-blue-800',
      Environment: 'bg-green-100 text-green-800',
      Entertainment: 'bg-purple-100 text-purple-800',
      Finance: 'bg-yellow-100 text-yellow-800',
      Politics: 'bg-red-100 text-red-800',
      Health: 'bg-pink-100 text-pink-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 hover:border-blue-200 group"
      onClick={onClick}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {trend.topic}
              </h3>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
            </div>
            <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(trend.category)}`}>
              {trend.category}
            </span>
          </div>
          <div className="flex items-center gap-1">
            {isGrowthPositive ? (
              <TrendingUp className="w-5 h-5 text-green-500" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-500" />
            )}
            <span className={`text-sm font-semibold ${isGrowthPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isGrowthPositive ? '+' : ''}{trend.growth.toFixed(1)}%
            </span>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {trend.description}
        </p>
        
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{formatNumber(trend.volume)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{trend.peakTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div className={`capitalize font-medium ${getSentimentColor(trend.sentiment)}`}>
            {trend.sentiment}
          </div>
        </div>
        
        <div className="mt-4 flex flex-wrap gap-1">
          {trend.relatedTopics.slice(0, 3).map((topic, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};