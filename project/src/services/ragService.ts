import { SocialPost, SearchResult } from '../types';
import { mockPosts } from '../data/mockData';

// Simple text similarity function (in a real system, this would use embeddings)
const calculateSimilarity = (text1: string, text2: string): number => {
  const words1 = text1.toLowerCase().split(/\W+/);
  const words2 = text2.toLowerCase().split(/\W+/);
  
  const intersection = words1.filter(word => words2.includes(word));
  const union = new Set([...words1, ...words2]);
  
  return intersection.length / union.size;
};

// Generate contextual information based on post content
const generateContext = (post: SocialPost, query: string): string => {
  const contexts = [
    `This ${post.platform} post about "${post.hashtags.join(', ')}" gained significant traction with ${post.engagement.likes.toLocaleString()} likes. The content reflects current ${post.category.toLowerCase()} trends and has a ${post.sentiment} sentiment.`,
    `Posted on ${post.platform} by ${post.author}, this content has achieved a viral score of ${(post.viralScore * 100).toFixed(0)}%. The engagement metrics show strong community response with ${post.engagement.shares.toLocaleString()} shares.`,
    `This ${post.sentiment} sentiment post from ${post.platform} demonstrates current discourse around ${post.category.toLowerCase()}. The high engagement (${post.engagement.comments.toLocaleString()} comments) indicates significant community interest.`
  ];
  
  return contexts[Math.floor(Math.random() * contexts.length)];
};

export class RAGService {
  private posts: SocialPost[] = mockPosts;

  // Simulate vector search with text similarity
  async searchSimilarContent(query: string, limit: number = 5): Promise<SearchResult[]> {
    const results = this.posts
      .map(post => ({
        post,
        relevanceScore: calculateSimilarity(query, `${post.content} ${post.hashtags.join(' ')}`),
        context: generateContext(post, query)
      }))
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, limit);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return results;
  }

  // Get contextual information about a specific trend or topic
  async getContextualInfo(topic: string): Promise<string> {
    const relatedPosts = this.posts.filter(post => 
      post.hashtags.some(tag => tag.toLowerCase().includes(topic.toLowerCase())) ||
      post.content.toLowerCase().includes(topic.toLowerCase())
    );

    if (relatedPosts.length === 0) {
      return `No specific information found about "${topic}". This might be an emerging trend worth monitoring.`;
    }

    const avgEngagement = relatedPosts.reduce((sum, post) => 
      sum + post.engagement.likes + post.engagement.shares + post.engagement.comments, 0
    ) / relatedPosts.length;

    const sentimentCounts = relatedPosts.reduce((acc, post) => {
      acc[post.sentiment] = (acc[post.sentiment] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const dominantSentiment = Object.entries(sentimentCounts)
      .sort(([,a], [,b]) => b - a)[0][0];

    return `Topic "${topic}" shows ${dominantSentiment} sentiment across ${relatedPosts.length} posts with average engagement of ${Math.round(avgEngagement).toLocaleString()}. This indicates ${dominantSentiment === 'positive' ? 'favorable' : dominantSentiment === 'negative' ? 'concerning' : 'neutral'} public reception.`;
  }

  // Analyze content patterns for viral prediction
  async analyzeViralPatterns(content: string): Promise<{
    viralPotential: number;
    reasons: string[];
    suggestions: string[];
  }> {
    const features = {
      hasHashtags: content.includes('#'),
      hasEmojis: /[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F700}-\u{1F77F}]|[\u{1F780}-\u{1F7FF}]|[\u{1F800}-\u{1F8FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/u.test(content),
      isQuestion: content.includes('?'),
      hasCallToAction: /share|like|comment|follow|subscribe/i.test(content),
      length: content.length,
      hasNumbers: /\d+/.test(content)
    };

    let score = 0.3; // Base score
    const reasons = [];
    const suggestions = [];

    if (features.hasHashtags) {
      score += 0.2;
      reasons.push('Contains relevant hashtags for discoverability');
    } else {
      suggestions.push('Add 2-3 relevant hashtags to increase reach');
    }

    if (features.hasEmojis) {
      score += 0.15;
      reasons.push('Uses emojis to increase engagement');
    } else {
      suggestions.push('Consider adding emojis to make content more engaging');
    }

    if (features.isQuestion) {
      score += 0.1;
      reasons.push('Poses questions to encourage interaction');
    }

    if (features.hasCallToAction) {
      score += 0.15;
      reasons.push('Includes clear call-to-action');
    } else {
      suggestions.push('Add a call-to-action to boost engagement');
    }

    if (features.length > 50 && features.length < 280) {
      score += 0.1;
      reasons.push('Optimal content length for engagement');
    } else if (features.length <= 50) {
      suggestions.push('Consider adding more context to your content');
    } else {
      suggestions.push('Try shortening your content for better engagement');
    }

    return {
      viralPotential: Math.min(score, 0.95),
      reasons,
      suggestions: suggestions.slice(0, 3) // Limit suggestions
    };
  }
}