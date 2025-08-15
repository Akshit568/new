import { SocialPost, Trend } from '../types';

export const mockPosts: SocialPost[] = [
  {
    id: '1',
    platform: 'twitter',
    content: 'Just witnessed the most incredible AI breakthrough! The future is here 🤖 #AIRevolution #TechTrends',
    author: '@techvisioneer',
    timestamp: new Date('2025-01-13T10:30:00Z'),
    engagement: { likes: 15420, shares: 3240, comments: 890 },
    hashtags: ['AIRevolution', 'TechTrends'],
    sentiment: 'positive',
    viralScore: 0.89,
    category: 'Technology'
  },
  {
    id: '2',
    platform: 'instagram',
    content: 'Climate action starts with each of us. Every small step counts! 🌱 #ClimateChange #Sustainability',
    author: '@eco_warrior_2025',
    timestamp: new Date('2025-01-13T09:15:00Z'),
    engagement: { likes: 8930, shares: 2100, comments: 456 },
    hashtags: ['ClimateChange', 'Sustainability'],
    sentiment: 'positive',
    viralScore: 0.73,
    category: 'Environment'
  },
  {
    id: '3',
    platform: 'tiktok',
    content: 'This dance trend is taking over! Who else is obsessed? 💃 #DanceChallenge #Viral',
    author: '@dancemaster_99',
    timestamp: new Date('2025-01-13T11:45:00Z'),
    engagement: { likes: 234500, shares: 45600, comments: 12300 },
    hashtags: ['DanceChallenge', 'Viral'],
    sentiment: 'positive',
    viralScore: 0.96,
    category: 'Entertainment'
  },
  {
    id: '4',
    platform: 'reddit',
    content: 'Market volatility reaching new heights. Time to reassess investment strategies? #Finance #Investing',
    author: 'u/FinanceGuru2025',
    timestamp: new Date('2025-01-13T08:20:00Z'),
    engagement: { likes: 5670, shares: 890, comments: 234 },
    hashtags: ['Finance', 'Investing'],
    sentiment: 'neutral',
    viralScore: 0.62,
    category: 'Finance'
  },
  {
    id: '5',
    platform: 'twitter',
    content: 'Breaking: Major policy changes announced. This could reshape everything we know. #Policy #Politics',
    author: '@newsalert_now',
    timestamp: new Date('2025-01-13T07:30:00Z'),
    engagement: { likes: 23400, shares: 8900, comments: 3400 },
    hashtags: ['Policy', 'Politics'],
    sentiment: 'neutral',
    viralScore: 0.84,
    category: 'Politics'
  },
  {
    id: '6',
    platform: 'instagram',
    content: 'Mental health awareness is so important. Taking care of ourselves first 💙 #MentalHealth #Wellness',
    author: '@wellness_advocate',
    timestamp: new Date('2025-01-13T12:00:00Z'),
    engagement: { likes: 12800, shares: 3400, comments: 678 },
    hashtags: ['MentalHealth', 'Wellness'],
    sentiment: 'positive',
    viralScore: 0.71,
    category: 'Health'
  }
];

export const mockTrends: Trend[] = [
  {
    id: 't1',
    topic: 'AI Revolution',
    posts: mockPosts.filter(p => p.hashtags.includes('AIRevolution')),
    growth: 145.3,
    volume: 89420,
    sentiment: 'positive',
    category: 'Technology',
    peakTime: new Date('2025-01-13T10:30:00Z'),
    description: 'Major AI breakthroughs are causing widespread discussion about the future of technology and its impact on society.',
    relatedTopics: ['Machine Learning', 'Automation', 'Future Tech'],
    culturalContext: 'This trend reflects growing public awareness and excitement about AI capabilities, particularly in creative and professional applications.'
  },
  {
    id: 't2',
    topic: 'Climate Action',
    posts: mockPosts.filter(p => p.hashtags.includes('ClimateChange')),
    growth: 78.9,
    volume: 156780,
    sentiment: 'positive',
    category: 'Environment',
    peakTime: new Date('2025-01-13T09:15:00Z'),
    description: 'Renewed focus on environmental sustainability and individual responsibility in fighting climate change.',
    relatedTopics: ['Sustainability', 'Green Energy', 'Carbon Footprint'],
    culturalContext: 'Part of a broader environmental consciousness movement, particularly strong among younger demographics.'
  },
  {
    id: 't3',
    topic: 'Viral Dance Challenge',
    posts: mockPosts.filter(p => p.hashtags.includes('DanceChallenge')),
    growth: 234.7,
    volume: 445600,
    sentiment: 'positive',
    category: 'Entertainment',
    peakTime: new Date('2025-01-13T11:45:00Z'),
    description: 'A new dance trend spreading rapidly across social media platforms, particularly TikTok.',
    relatedTopics: ['Social Media Trends', 'Youth Culture', 'Music'],
    culturalContext: 'Represents the power of social media to create global cultural phenomena, especially among Gen Z users.'
  },
  {
    id: 't4',
    topic: 'Market Analysis',
    posts: mockPosts.filter(p => p.hashtags.includes('Finance')),
    growth: 45.2,
    volume: 67890,
    sentiment: 'neutral',
    category: 'Finance',
    peakTime: new Date('2025-01-13T08:20:00Z'),
    description: 'Discussion around current market volatility and investment strategies for uncertain times.',
    relatedTopics: ['Stock Market', 'Investment', 'Economic Trends'],
    culturalContext: 'Reflects ongoing economic uncertainty and the democratization of financial information through social media.'
  }
];

export const generateMockAnalytics = () => {
  const hours = Array.from({ length: 24 }, (_, i) => {
    const hour = new Date();
    hour.setHours(i, 0, 0, 0);
    return {
      time: hour.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      value: Math.floor(Math.random() * 1000) + 100
    };
  });

  return {
    hourlyGrowth: hours,
    sentimentBreakdown: [
      { sentiment: 'Positive', count: 65 },
      { sentiment: 'Neutral', count: 25 },
      { sentiment: 'Negative', count: 10 }
    ],
    platformDistribution: [
      { platform: 'Twitter', count: 40 },
      { platform: 'Instagram', count: 30 },
      { platform: 'TikTok', count: 20 },
      { platform: 'Reddit', count: 10 }
    ],
    engagementMetrics: [
      { metric: 'Average Likes', value: 15420 },
      { metric: 'Total Shares', value: 89340 },
      { metric: 'Comments', value: 34560 },
      { metric: 'Viral Score', value: 0.78 }
    ]
  };
};