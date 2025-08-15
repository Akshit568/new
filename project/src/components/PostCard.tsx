import React from 'react';
import { Heart, Share, MessageCircle, ExternalLink, BarChart3 } from 'lucide-react';
import { SocialPost } from '../types';

interface PostCardProps {
  post: SocialPost;
  showAnalytics?: boolean;
}

export const PostCard: React.FC<PostCardProps> = ({ post, showAnalytics = false }) => {
  const getPlatformColor = (platform: string) => {
    const colors = {
      twitter: 'bg-blue-500',
      instagram: 'bg-gradient-to-r from-purple-500 to-pink-500',
      tiktok: 'bg-black',
      reddit: 'bg-orange-500'
    };
    return colors[platform as keyof typeof colors] || 'bg-gray-500';
  };

  const getPlatformIcon = (platform: string) => {
    return platform.charAt(0).toUpperCase() + platform.slice(1);
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-50';
      case 'negative': return 'text-red-600 bg-red-50';
      default: return 'text-yellow-600 bg-yellow-50';
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full ${getPlatformColor(post.platform)} flex items-center justify-center text-white text-xs font-bold`}>
              {getPlatformIcon(post.platform)[0]}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{post.author}</p>
              <p className="text-xs text-gray-500">
                {post.timestamp.toLocaleDateString()} • {post.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getSentimentColor(post.sentiment)}`}>
              {post.sentiment}
            </span>
            {showAnalytics && (
              <div className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full">
                <BarChart3 className="w-3 h-3" />
                {(post.viralScore * 100).toFixed(0)}%
              </div>
            )}
          </div>
        </div>
        
        <p className="text-gray-800 mb-4 leading-relaxed">
          {post.content}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {post.hashtags.map((tag, index) => (
            <span key={index} className="text-blue-600 text-sm hover:text-blue-800 cursor-pointer">
              #{tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors">
              <Heart className="w-4 h-4" />
              <span className="text-sm font-medium">{formatNumber(post.engagement.likes)}</span>
            </button>
            <button className="flex items-center gap-2 text-gray-500 hover:text-green-500 transition-colors">
              <Share className="w-4 h-4" />
              <span className="text-sm font-medium">{formatNumber(post.engagement.shares)}</span>
            </button>
            <button className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm font-medium">{formatNumber(post.engagement.comments)}</span>
            </button>
          </div>
          <button className="text-gray-400 hover:text-gray-600 transition-colors">
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};