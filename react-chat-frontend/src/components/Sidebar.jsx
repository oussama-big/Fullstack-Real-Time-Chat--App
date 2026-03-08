import React from 'react';
import { ContactItem } from './ContactItem.jsx';
import { useTheme } from '../theme/ThemeContext.jsx';

export const Sidebar = ({ currentUser, contacts, selectedContact, unreadCounts, onContactSelect, onShowProfile, onLogout }) => {
  const safeContacts = Array.isArray(contacts) ? contacts : [];
  const { themeName, setThemeName } = useTheme();

  const toggleTheme = () => setThemeName(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <div style={{ width: '30%', minWidth: '300px', backgroundColor: 'var(--sidebar)', borderRight: '1px solid var(--sidebarBorder)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '20px', backgroundColor: 'var(--sidebarHeader)', borderBottom: '1px solid var(--sidebarBorder)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div onClick={onShowProfile} style={{ display: 'flex', alignItems: 'center', gap: '15px', cursor: 'pointer', transition: '0.2s' }} title="Modifier le profil">
          {currentUser?.profilePic ? (
            <img src={currentUser.profilePic} alt="Profil" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
          ) : (
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#007bff', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: '18px' }}>{currentUser?.username?.charAt(0).toUpperCase()}</div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <strong style={{ fontSize: '16px', color: 'var(--text)' }}>{currentUser?.username}</strong>
            <span style={{ fontSize: '11px', color: 'var(--textMuted)' }}>Profil</span>
          </div>
        </div>
        <button onClick={toggleTheme} style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '20px' }}>
          {themeName === 'light' ? '🌙' : '☀️'}
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ padding: '15px 20px', fontSize: '12px', color: 'var(--textMuted)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Discussions</div>
        <ContactItem contact={{ username: "Global" }} isSelected={selectedContact === "Global"} onClick={onContactSelect} unreadCount={unreadCounts["Global"]} />
        {safeContacts.filter(c => c && c.username !== currentUser?.username).map((contact, index) => (
          <ContactItem key={contact.id || index} contact={contact} isSelected={selectedContact === contact.username} onClick={onContactSelect} unreadCount={unreadCounts[contact.username]} />
        ))}
      </div>
      <button onClick={onLogout} style={{ padding: '15px', backgroundColor: '#dc3545', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}>Déconnexion</button>
    </div>
  );
};