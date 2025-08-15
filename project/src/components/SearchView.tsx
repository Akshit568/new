import React, { useState } from 'react';
import { SearchBar } from './SearchBar';
import { PostCard } from './PostCard';
import { SearchResult } from '../types';
import { RAGService } from '../services/ragService';
import { MessageSquare, Lightbulb, Sparkles } from 'lucide-react';

const ragService = new RAGService();

export const SearchView: React.FC = () => {
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [contextInfo, setContextInfo] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');

  const handleSearch = async (searchQuery: string) => {
    setLoading(true);
    setQuery(searchQuery);
    
    try {
      const [results, context] = await Promise.all([
        ragService.searchSimilarContent(searchQuery),
        ragService.getContextualInfo(searchQuery)
      ]);
      
      setSearchResults(results);
      setContextInfo(context);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          RAG-Powered Content Search
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
          Search for trending topics, analyze social movements, or explore viral content patterns. 
          Our AI provides contextual insights and related content.
        </p>
        <SearchBar onSearch={handleSearch} loading={loading} />
      </div>

      {contextInfo && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Contextual Insights</h3>
              <p className="text-gray-700 leading-relaxed">{contextInfo}</p>
            </div>
          </div>
        </div>
      )}

      {searchResults.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-6">
            <MessageSquare className="w-6 h-6 text-purple-500" />
            <h2 className="text-2xl font-bold text-gray-900">
              Search Results for "{query}"
            </h2>
            <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm font-medium rounded-full">
              {searchResults.length} results
            </span>
          </div>
          
          <div className="space-y-6">
            {searchResults.map((result, index) => (
              <div key={`${result.post.id}-${index}`} className="space-y-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-lg">
                  <Sparkles className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-700">
                    Relevance Score: {(result.relevanceScore * 100).toFixed(1)}%
                  </span>
                </div>
                <PostCard post={result.post} showAnalytics />
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">AI Context Analysis:</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">{result.context}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && !searchResults.length && !contextInfo && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-8 h-8 text-blue-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Start Your Search</h3>
          <p className="text-gray-600">
            Try searching for topics like "AI Revolution", "Climate Change", or "Social Movements"
          </p>
        </div>
      )}
    </div>
  );
};