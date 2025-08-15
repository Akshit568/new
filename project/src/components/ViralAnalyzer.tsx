import React, { useState } from 'react';
import { Zap, TrendingUp, Lightbulb, Send } from 'lucide-react';
import { RAGService } from '../services/ragService';

const ragService = new RAGService();

export const ViralAnalyzer: React.FC = () => {
  const [content, setContent] = useState('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!content.trim()) return;
    
    setLoading(true);
    try {
      const result = await ragService.analyzeViralPatterns(content);
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <Zap className="w-6 h-6 text-yellow-500" />
        <h2 className="text-xl font-bold text-gray-900">Viral Content Analyzer</h2>
      </div>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
            Enter your content to analyze viral potential:
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Enter your social media post content here..."
            className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={4}
          />
        </div>
        
        <button
          onClick={handleAnalyze}
          disabled={loading || !content.trim()}
          className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-3 rounded-lg font-semibold hover:from-yellow-500 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Analyze Viral Potential
            </>
          )}
        </button>
        
        {analysis && (
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
              <div className="flex-shrink-0">
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Viral Potential: {(analysis.viralPotential * 100).toFixed(0)}%
                </h3>
                <p className="text-sm text-gray-600">
                  {analysis.viralPotential > 0.7 ? 'High potential for viral spread!' : 
                   analysis.viralPotential > 0.4 ? 'Moderate viral potential' : 
                   'Low viral potential - consider improvements'}
                </p>
              </div>
            </div>
            
            {analysis.reasons.length > 0 && (
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">✅ What's Working:</h4>
                <ul className="space-y-1">
                  {analysis.reasons.map((reason: string, index: number) => (
                    <li key={index} className="text-sm text-green-700">• {reason}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {analysis.suggestions.length > 0 && (
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="w-4 h-4 text-blue-600" />
                  <h4 className="font-semibold text-blue-800">Suggestions for Improvement:</h4>
                </div>
                <ul className="space-y-1">
                  {analysis.suggestions.map((suggestion: string, index: number) => (
                    <li key={index} className="text-sm text-blue-700">• {suggestion}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};