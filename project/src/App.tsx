import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { SearchView } from './components/SearchView';
import { ViralAnalyzer } from './components/ViralAnalyzer';
import { useRealTimeData } from './hooks/useRealTimeData';

function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'search' | 'analyzer'>('dashboard');
  const { trends, posts, lastUpdate } = useRealTimeData();

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard trends={trends} posts={posts} />;
      case 'search':
        return <SearchView />;
      case 'analyzer':
        return <ViralAnalyzer />;
      default:
        return <Dashboard trends={trends} posts={posts} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        activeView={activeView} 
        onViewChange={setActiveView}
        lastUpdate={lastUpdate}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
      
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-600 mb-2">
              Social Media RAG System with Trend Analysis
            </p>
            <p className="text-sm text-gray-500">
              Powered by AI • Real-time monitoring • Cultural context analysis
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;