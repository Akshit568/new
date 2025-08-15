import { useState, useEffect } from 'react';
import { Trend, SocialPost } from '../types';
import { mockTrends, mockPosts } from '../data/mockData';

export const useRealTimeData = () => {
  const [trends, setTrends] = useState<Trend[]>(mockTrends);
  const [posts, setPosts] = useState<SocialPost[]>(mockPosts);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time updates
      setTrends(current => 
        current.map(trend => ({
          ...trend,
          growth: trend.growth + (Math.random() - 0.5) * 10,
          volume: Math.max(0, trend.volume + Math.floor((Math.random() - 0.3) * 1000))
        }))
      );

      setPosts(current => 
        current.map(post => ({
          ...post,
          engagement: {
            likes: Math.max(0, post.engagement.likes + Math.floor(Math.random() * 100)),
            shares: Math.max(0, post.engagement.shares + Math.floor(Math.random() * 50)),
            comments: Math.max(0, post.engagement.comments + Math.floor(Math.random() * 20))
          }
        }))
      );

      setLastUpdate(new Date());
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  return { trends, posts, lastUpdate };
};