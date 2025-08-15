export interface SocialPost {
  id: string;
  platform: 'twitter' | 'instagram' | 'tiktok' | 'reddit';
  content: string;
  author: string;
  timestamp: Date;
  engagement: {
    likes: number;
    shares: number;
    comments: number;
  };
  hashtags: string[];
  sentiment: 'positive' | 'negative' | 'neutral';
  viralScore: number;
  category: string;
}

export interface Trend {
  id: string;
  topic: string;
  posts: SocialPost[];
  growth: number;
  volume: number;
  sentiment: 'positive' | 'negative' | 'neutral';
  category: string;
  peakTime: Date;
  description: string;
  relatedTopics: string[];
  culturalContext?: string;
}

export interface SearchResult {
  post: SocialPost;
  relevanceScore: number;
  context: string;
}

export interface TrendAnalytics {
  hourlyGrowth: { time: string; value: number }[];
  sentimentBreakdown: { sentiment: string; count: number }[];
  platformDistribution: { platform: string; count: number }[];
  engagementMetrics: { metric: string; value: number }[];
}