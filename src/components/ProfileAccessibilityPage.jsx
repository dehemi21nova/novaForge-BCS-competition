import React, { useState } from 'react';
import '../styles/ProfileAccessibilityPage.css';

const SETTINGS = [
  { id: 'step-free', icon: '♿', label: 'Step-Free', detail: 'Routes', active: true },
  { id: 'voice', icon: '◖', label: 'Voice', detail: 'Guidance', active: true },
  { id: 'large-text', icon: 'Aˢ', label: 'Large Text', detail: '', active: false },
  { id: 'minimum-walking', icon: '♙', label: 'Minimum Walking', detail: '', active: false },
];

const ProfileAccessibilityPage = ({ onBack }) => {
  const [settings, setSettings] = useState(() => Object.fromEntries(SETTINGS.map((setting) => [setting.id, setting.active])));

  const toggleSetting = (id) => {
    setSettings((current) => ({ ...current, [id]: !current[id] }));
  };

  return (
    <main className="profile-page">
      <header className="profile-header">
        <button className="profile-back" onClick={onBack} aria-label="Back to home">←</button>
        <h1>Profile &amp; Accessibility</h1>
        <button className="profile-settings" aria-label="Profile settings">⚙</button>
      </header>

      <section className="profile-top" aria-label="Profile overview">
        <div className="profile-avatar"><span>NF</span></div>
        <h2>Move Freely</h2>
        <p>A mobility-friendly journey</p>
      </section>

      <section className="profile-settings-grid" aria-label="Accessibility preferences">
        {SETTINGS.map((setting) => (
          <button className={`profile-setting-card ${settings[setting.id] ? 'active' : ''}`} key={setting.id} onClick={() => toggleSetting(setting.id)} aria-pressed={settings[setting.id]}>
            <span className="profile-setting-icon">{setting.icon}</span>
            <span className="profile-setting-label">{setting.label}<small>{setting.detail}</small></span>
            <span className="profile-toggle" aria-hidden="true"><i /></span>
          </button>
        ))}
      </section>

      <section className="profile-lower-grid">
        <article className="account-dashboard">
          <p className="profile-eyebrow">Account dashboard</p>
          <div className="account-route account-route-featured"><span>♿</span><div><strong>Accessible Route</strong><small>◉ 100% Step Free</small></div><i className="account-route-image" /></div>
          <p className="profile-eyebrow account-more">More routes</p>
          <div className="account-route"><span>♿</span><div><strong>Accessible Route</strong><small>◉ 100% Step Free</small></div><i className="account-route-image second" /></div>
          <div className="account-badges"><span>♿ UN Access</span><span>△ Wheelchair Space</span></div>
        </article>

        <article className="route-preview">
          <p className="profile-eyebrow">Accessible Route Preview</p>
          <button className="preview-route active"><span>♿</span> Start Pod <i /> <b>›</b></button>
          <button className="preview-route rail"><span>▤</span> Rail Routs <i /> <b>›</b></button>
          <button className="preview-route shuttle"><span>♨</span> Støc Pick <i /> <b>›</b></button>
        </article>
      </section>
    </main>
  );
};

export default ProfileAccessibilityPage;