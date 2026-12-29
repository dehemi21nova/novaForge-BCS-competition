import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import SearchBar from './components/SearchBar.jsx';
import QuickDestinations from './components/QuickDestinations.jsx';
import JourneyIntelligence from './components/JourneyIntelligence.jsx';
import ExploreRouteButton from './components/ExploreRouteButton.jsx';
import MobileBottomNav from './components/MobileBottomNav.jsx';
import KduJourneyPage from './components/KduJourneyPage.jsx';
import LiveJourneyPage from './components/LiveJourneyPage.jsx';
import './App.css';

const destinationSuggestions = [
  'KDU Ratmalana',
  'Colombo Fort',
  'City Hub',
  'Airport',
  'Home',
];

const App = () => {
  const [searchQuery, setSearchQuery]               = useState('');
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [selectedMode, setSelectedMode]             = useState('smart');
  const [isVoiceActive, setIsVoiceActive]           = useState(false);
  const [activeNavItem, setActiveNavItem]           = useState('home');
  const [mousePosition, setMousePosition]           = useState({ x: 0, y: 0 });
  const [routeExplored, setRouteExplored]           = useState(false);
  const [activePage, setActivePage]                 = useState('home');

  /* Parallax mouse tracking (desktop only) */
  const handleMouseMove = useCallback((e) => {
    const x = (e.clientX / window.innerWidth  - 0.5) * 2; // -1 to 1
    const y = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1
    setMousePosition({ x, y });
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (mq.matches && !prefersReducedMotion.matches) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  /* Destination selection → fill search bar */
  const handleDestinationSelect = (destination) => {
    if (destination && destination.id === 'kdu') {
      setActivePage('kdu');
      return;
    }

    const destinationName = destination?.name || destination;
    const selectedId = destination?.id || destinationName.toLowerCase().replace(/\s+/g, '-');

    setSelectedDestination(selectedId);
    setSearchQuery(destinationName);
    setRouteExplored(false);
  };

  const handleBackToHome = () => {
    setActivePage('home');
  };

  const handleNavItemClick = (item) => {
    setActiveNavItem(item);
    if (item === 'home' || item === 'profile') {
      setActivePage('home');
    }
  };

  /* Travel mode selection */
  const handleModeSelect = (modeId) => {
    setSelectedMode(modeId);
  };

  /* Voice search */
  const handleVoiceToggle = () => {
    setIsVoiceActive(prev => !prev);
    if (!isVoiceActive) {
      setTimeout(() => setIsVoiceActive(false), 4000);
    }
  };

  /* Explore route */
  const handleExploreRoute = () => {
    if (searchQuery.trim()) {
      setRouteExplored(true);
      console.log(`[novaForge] Exploring route to: ${searchQuery} | Mode: ${selectedMode}`);
      // → Connect to real route-planning API here
    }
  };

  return (
    <div className="app">
      {activePage === 'kdu' ? (
        <KduJourneyPage onBack={handleBackToHome} onSmartPick={() => setActivePage('live')} />
      ) : activePage === 'live' ? (
        <LiveJourneyPage onBack={() => setActivePage('kdu')} />
      ) : (
        <>
      <Navbar activeNavItem={activeNavItem} onNavItemClick={handleNavItemClick} />

      <main className="app-main">
        {/* ── Hero ─────────────────────────────── */}
        <HeroSection
          mousePosition={mousePosition}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          suggestions={destinationSuggestions}
          onSelectSuggestion={handleDestinationSelect}
          isVoiceActive={isVoiceActive}
          onVoiceToggle={handleVoiceToggle}
          onExplore={handleExploreRoute}
        />

        {/* ── Content sections ─────────────────── */}
        <div className="app-content">
          <div className="app-grid">
            {/* Left column on desktop */}
            <div className="app-grid-left">
              <QuickDestinations
                selectedDestination={selectedDestination}
                onSelect={handleDestinationSelect}
              />
              <ExploreRouteButton
                onExplore={handleExploreRoute}
                active={!!searchQuery.trim()}
                explored={routeExplored}
              />
            </div>

            {/* Right column on desktop */}
            <div className="app-grid-right">
              <JourneyIntelligence
                destination={searchQuery}
                mode={selectedMode}
                explored={routeExplored}
              />
            </div>
          </div>
        </div>
      </main>

      <MobileBottomNav activeItem={activeNavItem} onItemClick={handleNavItemClick} />
        </>
      )}
    </div>
  );
};

export default App;
