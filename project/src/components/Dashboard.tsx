import React, { useState } from 'react';
import { TrendCard } from './TrendCard';
import { PostCard } from './PostCard';
import { TrendAnalytics } from './TrendAnalytics';
import { Trend, SocialPost } from '../types';
import { generateMockAnalytics } from '../data/mockData';
import { ArrowRight, BarChart3, TrendingUp, Users, Zap } from 'lucide-react';

interface DashboardProps {
  trends: Trend[];
  posts: SocialPost[];
}

export const Dashboard: React.FC<DashboardProps> = ({ trends, posts }) => {
  const [selectedTrend, setSelectedTrend] = useState<Trend | null>(null);
  const analytics = generateMockAnalytics();

  const topTrends = trends.sort((a, b) => b.growth - a.growth).slice(0, 6);
  const viralPosts = posts.sort((a, b) => b.viralScore - a.viralScore).slice(0, 4);

  const totalVolume = trends.reduce((sum, trend) => sum + trend.volume, 0);
  const avgGrowth = trends.reduce((sum, trend) => sum + trend.growth, 0) / trends.length;
  const positiveRate = (trends.filter(t => t.sentiment === 'positive').length / trends.length) * 100;

  if (selectedTrend) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSelectedTrend(null)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Dashboard
          </button>
          <h2 className="text-2xl font-bold text-gray-900">{selectedTrend.topic}</h2>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{selectedTrend.volume.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Total Volume</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">+{selectedTrend.growth.toFixed(1)}%</div>
              <div className="text-sm text-gray-600">Growth Rate</div>
            </div>
            <div className="text-center">
              <div className={`text-3xl font-bold capitalize ${
                selectedTrend.sentiment === 'positive' ? 'text-green-600' :
                selectedTrend.sentiment === 'negative' ? 'text-red-600' : 'text-yellow-600'
              }`}>
                {selectedTrend.sentiment}
              </div>
              <div className="text-sm text-gray-600">Sentiment</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{selectedTrend.posts.length}</div>
              <div className="text-sm text-gray-600">Posts</div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-600 mb-4">{selectedTrend.description}</p>
            
            {selectedTrend.culturalContext && (
              <>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Cultural Context</h3>
                <p className="text-gray-600 mb-4">{selectedTrend.culturalContext}</p>
              </>
            )}
            
            <h3 className="text-lg font-bold text-gray-900 mb-2">Related Topics</h3>
            <div className="flex flex-wrap gap-2">
              {selectedTrend.relatedTopics.map((topic, index) => (
                <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <h3 className="text-xl font-bold text-gray-900">Related Posts</h3>
          {selectedTrend.posts.map((post) => (
            <PostCard key={post.id} post={post} showAnalytics />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Volume</p>
              <p className="text-2xl font-bold text-gray-900">{totalVolume.toLocaleString()}</p>
            </div>
            <Users className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Avg Growth</p>
              <p className="text-2xl font-bold text-green-600">+{avgGrowth.toFixed(1)}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Positive Rate</p>
              <p className="text-2xl font-bold text-purple-600">{positiveRate.toFixed(0)}%</p>
            </div>
            <Zap className="w-8 h-8 text-purple-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Active Trends</p>
              <p className="text-2xl font-bold text-orange-600">{trends.length}</p>
            </div>
            <BarChart3 className="w-8 h-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Trending Topics */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Trending Topics</h2>
          <button className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium">
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topTrends.map((trend) => (
            <TrendCard 
              key={trend.id} 
              trend={trend} 
              onClick={() => setSelectedTrend(trend)} 
            />
          ))}
        </div>
      </div>

      {/* Analytics */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Analytics Overview</h2>
        <TrendAnalytics analytics={analytics} />
      </div>

      {/* Viral Content */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Viral Content</h2>
          <button className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium">
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {viralPosts.map((post) => (
            <PostCard key={post.id} post={post} showAnalytics />
          ))}
        </div>
      </div>
    </div>
  );
};