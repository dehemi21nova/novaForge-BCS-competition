import React, { useRef, useEffect, useMemo, useState, useId } from 'react';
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

export default function SearchBar({ value, onChange, suggestions = [], onSelectSuggestion, onExplore }) {
  const inputRef = useRef(null);
  const listId = useId();
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [voicePreview, setVoicePreview] = useState(false);

  useEffect(() => {
    if (!voicePreview) return;
    const timeout = setTimeout(() => setVoicePreview(false), 4000);
    return () => clearTimeout(timeout);
  }, [voicePreview]);

  const filteredSuggestions = useMemo(() => {
    const query = value.trim().toLowerCase();
    return suggestions.filter((item) => !query || item.toLowerCase().includes(query)).slice(0, 5);
  }, [suggestions, value]);
  const expanded = isFocused && filteredSuggestions.length > 0;
  const activeOption = expanded && activeIndex >= 0 ? filteredSuggestions[activeIndex] : undefined;

  function selectSuggestion(suggestion) {
    setIsFocused(false);
    setActiveIndex(-1);
    onSelectSuggestion(suggestion);
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      setIsFocused(false);
      setActiveIndex(-1);
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!filteredSuggestions.length) return;
      event.preventDefault();
      setIsFocused(true);
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex((previous) => previous === -1
        ? (direction === 1 ? 0 : filteredSuggestions.length - 1)
        : (previous + direction + filteredSuggestions.length) % filteredSuggestions.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (activeOption) selectSuggestion(activeOption);
      else {
        setIsFocused(false);
        onExplore();
      }
    }
  }

  return (
    <div className={`search-bar-wrapper glass ${isFocused ? 'focused' : ''}`} role="search">
      <span className="search-icon" aria-hidden="true"><SearchIcon /></span>
      <input id="destination-search" ref={inputRef} type="text" className="search-input"
        placeholder="Where do you want to go?" value={value}
        onChange={(event) => { onChange(event.target.value); setActiveIndex(-1); setIsFocused(true); setVoicePreview(false); }}
        onFocus={() => setIsFocused(true)}
        onBlur={() => { setIsFocused(false); setActiveIndex(-1); }}
        onKeyDown={handleKeyDown}
        role="combobox" aria-label="Search destination" aria-autocomplete="list"
        aria-expanded={expanded} aria-controls={expanded ? listId : undefined}
        aria-activedescendant={activeOption ? `${listId}-${activeIndex}` : undefined}
        autoComplete="off" spellCheck="false" />
      {value && (
        <button className="search-clear" type="button" aria-label="Clear search" onClick={() => {
          onChange(''); setActiveIndex(-1); inputRef.current?.focus();
        }}>✕</button>
      )}
      <span className="search-divider" aria-hidden="true" />
      <button className={`search-voice-btn ${voicePreview ? 'active' : ''}`}
        onClick={() => setVoicePreview((preview) => !preview)}
        aria-label="Preview voice search" aria-pressed={voicePreview} type="button">
        {voicePreview && <><span className="voice-ring voice-ring-1" aria-hidden="true" /><span className="voice-ring voice-ring-2" aria-hidden="true" /></>}
        <MicIcon active={voicePreview} />
      </button>
      {voicePreview && <p className="voice-preview-message" role="status">Voice input is a concept preview. Type a destination to continue.</p>}
      {expanded && (
        <div id={listId} className="search-suggestions" role="listbox" aria-label="Destination suggestions">
          {filteredSuggestions.map((suggestion, index) => (
            <button id={`${listId}-${index}`} key={suggestion} type="button" role="option"
              aria-selected={index === activeIndex} tabIndex={-1} className="search-suggestion"
              onPointerDown={(event) => event.preventDefault()} onClick={() => selectSuggestion(suggestion)}>
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
