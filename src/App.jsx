import React, { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import QuickDestinations from './components/QuickDestinations.jsx';
import JourneyIntelligence from './components/JourneyIntelligence.jsx';
import TravelModes from './components/TravelModes.jsx';
import ExploreRouteButton from './components/ExploreRouteButton.jsx';
import MobileBottomNav from './components/MobileBottomNav.jsx';
import { DEMO_ROUTES, normalizeDestination } from './data/demoJourney.js';
import './App.css';

// Load Leaflet and secondary screens only when they are needed.
const KduJourneyPage = lazy(() => import('./components/KduJourneyPage.jsx'));
const LiveJourneyPage = lazy(() => import('./components/LiveJourneyPage.jsx'));
const ProfileAccessibilityPage = lazy(() => import('./components/ProfileAccessibilityPage.jsx'));

const destinationSuggestions = ['KDU Ratmalana', 'Colombo Fort', 'City Hub', 'Airport', 'Home'];
const DEFAULT_SETTINGS = { 'step-free': true, voice: true, 'large-text': false, 'minimum-walking': false };
const SETTINGS_KEY = 'novaforge-accessibility';

function readSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    return Object.fromEntries(Object.entries(DEFAULT_SETTINGS).map(([id, value]) => [
      id, typeof saved?.[id] === 'boolean' ? saved[id] : value,
    ]));
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [selectedMode, setSelectedMode] = useState('smart');
  const [routeExplored, setRouteExplored] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState('home');
  const [activePage, setActivePage] = useState('home');
  const [activeRoute, setActiveRoute] = useState(DEMO_ROUTES[0]);
  const [navigationRequest, setNavigationRequest] = useState(null);
  const [settings, setSettings] = useState(readSettings);

  useEffect(() => {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* storage may be disabled */ }
    document.documentElement.classList.toggle('large-text', settings['large-text']);
    return () => document.documentElement.classList.remove('large-text');
  }, [settings]);

  useEffect(() => {
    if (!navigationRequest || activePage !== 'home') return;
    const frame = requestAnimationFrame(() => {
      const { target, focus } = navigationRequest;
      if (target === 'top') {
        window.scrollTo(0, 0);
        return;
      }
      const element = document.getElementById(target);
      if (!element) return;
      element.scrollIntoView({ block: 'start' });
      if (focus) element.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [navigationRequest, activePage]);

  useEffect(() => {
    if (activePage !== 'home') window.scrollTo(0, 0);
  }, [activePage]);

  const navigateHome = (target = 'top', item = 'home', focus = false) => {
    setActivePage('home');
    setActiveNavItem(item);
    setNavigationRequest({ target, focus });
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setSelectedDestination(null);
    setRouteExplored(false);
  };

  const handleDestinationSelect = (destination) => {
    const { id, name } = normalizeDestination(destination);
    if (!name) return;
    setSelectedDestination(id);
    setSearchQuery(name);
    setRouteExplored(false);
    if (id === 'kdu') {
      setActivePage('kdu');
      setActiveNavItem('routes');
    }
  };

  const handleExploreRoute = () => {
    const { id, name } = normalizeDestination(searchQuery);
    if (!name) return;
    setSelectedDestination(id);
    setSearchQuery(name);
    setRouteExplored(true);
    if (id === 'kdu') {
      setActivePage('kdu');
      setActiveNavItem('routes');
    } else {
      navigateHome('journey-results', 'intelligence', true);
    }
  };

  const handleNavItemClick = (item) => {
    if (item === 'profile') {
      setActivePage('profile');
      setActiveNavItem('profile');
    } else if (item === 'routes') {
      navigateHome('destination-picker', 'routes', true);
    } else if (item === 'intelligence' || item === 'smart') {
      if (item === 'smart') setSelectedMode('smart');
      navigateHome('journey-results', 'intelligence', true);
    } else {
      navigateHome();
    }
  };

  return (
    <div className="app">
      <Suspense fallback={<main className="page-loading" role="status">Loading your journey…</main>}>
        {activePage === 'kdu' ? (
          <KduJourneyPage onBack={() => navigateHome('destination-picker', 'routes')} onSelectRoute={(route) => {
            setActiveRoute(route);
            setActivePage('live');
          }} />
        ) : activePage === 'live' ? (
          <LiveJourneyPage route={activeRoute} onBack={() => setActivePage('kdu')} />
        ) : activePage === 'profile' ? (
          <ProfileAccessibilityPage onBack={() => navigateHome()} settings={settings} onToggle={(id) => {
            setSettings((current) => ({ ...current, [id]: !current[id] }));
          }} onReset={() => setSettings({ ...DEFAULT_SETTINGS })} />
        ) : (
          <>
            <Navbar activeNavItem={activeNavItem} onNavItemClick={handleNavItemClick} onLaunch={() => navigateHome('destination-search', 'home', true)} />
            <main className="app-main">
              <HeroSection
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
                suggestions={destinationSuggestions}
                onSelectSuggestion={handleDestinationSelect}
                onExplore={handleExploreRoute}
              />
              <div className="app-content">
                <div className="app-grid">
                  <div className="app-grid-left" id="destination-picker" tabIndex="-1">
                    <QuickDestinations selectedDestination={selectedDestination} onSelect={handleDestinationSelect} />
                    <TravelModes selectedMode={selectedMode} onSelect={(mode) => {
                      setSelectedMode(mode);
                      setRouteExplored(false);
                    }} />
                    <ExploreRouteButton onExplore={handleExploreRoute} active={!!searchQuery.trim()} explored={routeExplored} />
                  </div>
                  <div className="app-grid-right" id="journey-results" tabIndex="-1">
                    <JourneyIntelligence destination={searchQuery} mode={selectedMode} explored={routeExplored} />
                  </div>
                </div>
              </div>
            </main>
            <MobileBottomNav activeItem={activeNavItem === 'intelligence' ? 'smart' : activeNavItem} onItemClick={handleNavItemClick} />
          </>
        )}
      </Suspense>
    </div>
  );
}
