import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import WorkerApp from './components/WorkerApp';
import Heatmap from './components/Heatmap';
import Prediction from './components/Prediction';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Handle responsive sidebar
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setIsSidebarOpen(false);
      else setIsSidebarOpen(true);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Map active tabs to components and titles
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Dashboard />;
      case 'insights':
        return <WorkerApp />;
      case 'predictions':
        return <Prediction />;
      case 'alerts':
        return (
          <div className="flex flex-col gap-6 animate-fade-in">
            <div className="bg-card/40 border border-white/5 rounded-2xl p-6 flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="w-16 h-16 bg-warning-orange/10 text-warning-orange rounded-full flex items-center justify-center mx-auto mb-4 border border-warning-orange/20 shadow-[0_0_20px_rgba(255,176,32,0.15)]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" x2="12" y1="9" y2="13" /><line x1="12" x2="12.01" y1="17" y2="17" /></svg>
                </div>
                <h2 className="text-2xl font-bold mb-2">No Active Alerts</h2>
                <p className="text-text-muted">Your vulnerability monitoring system is active.<br />Any high-risk threshold breaches will appear here.</p>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'overview': return 'Executive Overview';
      case 'insights': return 'Worker Intelligence';
      case 'predictions': return 'Geographic Modeling';
      case 'alerts': return 'Vulnerability Alerts';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="flex h-[100dvh] w-full bg-background overflow-hidden selection:bg-primary/30 selection:text-white">
      {/* Sidebar Component */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        isMobile={isMobile}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden w-full relative z-10 transition-all duration-300">

        {/* Topbar Component */}
        <Topbar
          title={getPageTitle()}
          isMobile={isMobile}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        {/* Main Scrollable View */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-transparent custom-scrollbar p-5 md:p-8">
          <div className="max-w-7xl mx-auto w-full">
            {renderContent()}
          </div>
        </main>

      </div>
    </div>
  );
}

export default App;
