import React from 'react';
import '../styles/ProfileAccessibilityPage.css';

const SETTINGS = [
  { id: 'step-free', icon: '♿', label: 'Step-Free', detail: 'Routes' },
  { id: 'voice', icon: '◖', label: 'Voice', detail: 'Guidance' },
  { id: 'large-text', icon: 'Aˢ', label: 'Large Text', detail: '' },
  { id: 'minimum-walking', icon: '♙', label: 'Minimum Walking', detail: '' },
];

const ProfileAccessibilityPage = ({ onBack, settings, onToggle, onReset }) => {
  return (
    <main className="profile-page">
      <header className="profile-header">
        <button className="profile-back" onClick={onBack} aria-label="Back to home">←</button>
        <h1>Profile &amp; Accessibility</h1>
        <button className="profile-reset" onClick={onReset}>Reset</button>
      </header>

      <section className="profile-top" aria-label="Profile overview">
        <div className="profile-avatar"><span>NF</span></div>
        <h2>Move Freely</h2>
        <p>Preferences saved on this device</p>
      </section>

      <section className="profile-settings-grid" aria-label="Accessibility preferences">
        {SETTINGS.map((setting) => (
          <button className={`profile-setting-card ${settings[setting.id] ? 'active' : ''}`} key={setting.id} onClick={() => onToggle(setting.id)} aria-pressed={settings[setting.id]}>
            <span className="profile-setting-icon">{setting.icon}</span>
            <span className="profile-setting-label">{setting.label}<small>{setting.detail}</small></span>
            <span className="profile-toggle" aria-hidden="true"><i /></span>
          </button>
        ))}
      </section>

      <p className="profile-demo-note">Large Text changes the interface. Other accessibility preferences are saved for a future routing integration.</p>
      <section className="profile-lower-grid">
        <article className="account-dashboard">
          <p className="profile-eyebrow">Sample accessible routes</p>
          <div className="account-route account-route-featured"><span>♿</span><div><strong>Accessible Route</strong><small>Step-free concept</small></div><i className="account-route-image" /></div>
          <p className="profile-eyebrow account-more">Alternative</p>
          <div className="account-route"><span>♿</span><div><strong>Accessible Route</strong><small>Step-free concept</small></div><i className="account-route-image second" /></div>
          <div className="account-badges"><span>♿ Step-free preference</span><span>△ Wheelchair Space</span></div>
        </article>

        <article className="route-preview">
          <p className="profile-eyebrow">Accessible Route Preview</p>
          <div className="preview-route active"><span>♿</span> Pod route <i /></div>
          <div className="preview-route rail"><span>▤</span> Rail route <i /></div>
          <div className="preview-route shuttle"><span>♨</span> Shuttle route <i /></div>
        </article>
      </section>
    </main>
  );
};

export default ProfileAccessibilityPage;