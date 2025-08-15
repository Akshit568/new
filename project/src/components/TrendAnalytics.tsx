import React from 'react';
import { BarChart3, TrendingUp, Users, Zap } from 'lucide-react';
import { TrendAnalytics as TrendAnalyticsType } from '../types';

interface TrendAnalyticsProps {
  analytics: TrendAnalyticsType;
}

export const TrendAnalytics: React.FC<TrendAnalyticsProps> = ({ analytics }) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Hourly Growth Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-blue-500" />
          <h3 className="text-lg font-bold text-gray-900">Hourly Growth</h3>
        </div>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {analytics.hourlyGrowth.slice(-12).map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{item.time}</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-400 to-purple-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((item.value / 1000) * 100, 100)}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-900 w-12 text-right">
                  {formatNumber(item.value)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sentiment Breakdown */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-yellow-500" />
          <h3 className="text-lg font-bold text-gray-900">Sentiment Analysis</h3>
        </div>
        <div className="space-y-4">
          {analytics.sentimentBreakdown.map((item, index) => {
            const colors = {
              Positive: 'bg-green-500',
              Neutral: 'bg-yellow-500',
              Negative: 'bg-red-500'
            };
            const bgColors = {
              Positive: 'bg-green-50',
              Neutral: 'bg-yellow-50',
              Negative: 'bg-red-50'
            };
            return (
              <div key={index} className={`p-4 rounded-lg ${bgColors[item.sentiment as keyof typeof bgColors]}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{item.sentiment}</span>
                  <span className="text-lg font-bold text-gray-900">{item.count}%</span>
                </div>
                <div className="w-full bg-white rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full ${colors[item.sentiment as keyof typeof colors]} transition-all duration-700`}
                    style={{ width: `${item.count}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Platform Distribution */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-purple-500" />
          <h3 className="text-lg font-bold text-gray-900">Platform Distribution</h3>
        </div>
        <div className="space-y-3">
          {analytics.platformDistribution.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                  {item.platform[0]}
                </div>
                <span className="font-medium text-gray-900">{item.platform}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-400 to-purple-500 h-2 rounded-full"
                    style={{ width: `${item.count}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-900 w-8 text-right">{item.count}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Engagement Metrics */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-green-500" />
          <h3 className="text-lg font-bold text-gray-900">Key Metrics</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {analytics.engagementMetrics.map((item, index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {item.metric.includes('Score') 
                  ? `${(item.value * 100).toFixed(0)}%` 
                  : formatNumber(item.value)
                }
              </div>
              <div className="text-sm text-gray-600">{item.metric}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};