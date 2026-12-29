import React, { useRef, useEffect, useMemo, useState } from 'react';
import '../styles/SearchBar.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const MicIcon = ({ active }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="9" y="2" width="6" height="13" rx="3"
      fill={active ? 'var(--cyan)' : 'none'}
      stroke={active ? 'var(--cyan)' : 'currentColor'}
      strokeWidth="2"
    />
    <path d="M5 10c0 3.87 3.13 7 7 7s7-3.13 7-7"
      stroke={active ? 'var(--cyan)' : 'currentColor'}
      strokeWidth="2" strokeLinecap="round"
    />
    <line x1="12" y1="19" x2="12" y2="22"
      stroke={active ? 'var(--cyan)' : 'currentColor'}
      strokeWidth="2" strokeLinecap="round"
    />
  </svg>
);

const SearchBar = ({ value, onChange, suggestions = [], onSelectSuggestion, isVoiceActive, onVoiceToggle, onExplore }) => {
  const inputRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (!isVoiceActive) return;
    const timeout = setTimeout(() => {
      inputRef.current?.focus();
    }, 4100);
    return () => clearTimeout(timeout);
  }, [isVoiceActive]);

  const filteredSuggestions = useMemo(() => {
    if (!suggestions.length) return [];
    const query = value.trim().toLowerCase();
    if (!query) return suggestions.slice(0, 5);
    return suggestions.filter((item) => item.toLowerCase().includes(query)).slice(0, 5);
  }, [suggestions, value]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onExplore();
  };

  const handleSuggestionSelect = (suggestion) => {
    setIsFocused(false);
    onSelectSuggestion ? onSelectSuggestion(suggestion) : onChange(suggestion);
  };

  return (
    <div className={`search-bar-wrapper glass ${isFocused ? 'focused' : ''}`} role="search">
      <span className="search-icon" aria-hidden="true">
        <SearchIcon />
      </span>

      <input
        ref={inputRef}
        type="text"
        className="search-input"
        placeholder="Where do you want to go?"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setTimeout(() => setIsFocused(false), 120)}
        onKeyDown={handleKeyDown}
        aria-label="Search destination"
        autoComplete="off"
        spellCheck="false"
      />

      {value && (
        <button
          className="search-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
          type="button"
        >
          ✕
        </button>
      )}

      <span className="search-divider" aria-hidden="true" />

      <button
        className={`search-voice-btn ${isVoiceActive ? 'active' : ''}`}
        onClick={onVoiceToggle}
        aria-label={isVoiceActive ? 'Stop voice search' : 'Start voice search'}
        aria-pressed={isVoiceActive}
        type="button"
      >
        {isVoiceActive && (
          <>
            <span className="voice-ring voice-ring-1" aria-hidden="true" />
            <span className="voice-ring voice-ring-2" aria-hidden="true" />
          </>
        )}
        <MicIcon active={isVoiceActive} />
      </button>

      {isFocused && filteredSuggestions.length > 0 && (
        <div className="search-suggestions" role="listbox" aria-label="Destination suggestions">
          {filteredSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              className="search-suggestion"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleSuggestionSelect(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
