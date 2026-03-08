import React from 'react';

export const ContactItem = ({ contact, isSelected, onClick, unreadCount }) => {
  if (!contact) return null;
  const isGlobal = contact.username === "Global";
  const isOnline = contact.online || contact.isOnline;

  return (
    <div onClick={() => onClick(contact.username)} style={{ padding: '15px 20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '15px', backgroundColor: isSelected ? 'var(--hover)' : 'transparent', borderBottom: '1px solid var(--sidebarBorder)', transition: '0.2s' }}>
      <div style={{ position: 'relative', width: '40px', height: '40px' }}>
        {isGlobal ? (
          <div style={{ width: '100%', height: '100%', borderRadius: '50%', backgroundColor: '#28a745', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '20px' }}>🌍</div>
        ) : contact.profilePic ? (
          <img src={contact.profilePic} alt={contact.username} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
        ) : (
          <div style={{ width: '100%', height: '100%', borderRadius: '50%', backgroundColor: '#6c757d', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: '16px' }}>{contact.username?.charAt(0).toUpperCase()}</div>
        )}
        {!isGlobal && <div style={{ position: 'absolute', bottom: 0, right: 0, width: '12px', height: '12px', backgroundColor: isOnline ? '#25D366' : '#bbb', borderRadius: '50%', border: '2px solid white' }}></div>}
      </div>
      <span style={{ fontWeight: isSelected ? 'bold' : 'normal', color: 'var(--text)', flex: 1 }}>{isGlobal ? "Salon Global" : contact.username}</span>
      {unreadCount > 0 && <div style={{ backgroundColor: '#25D366', color: 'white', borderRadius: '50%', padding: '2px 8px', fontSize: '12px', fontWeight: 'bold' }}>{unreadCount}</div>}
    </div>
  );
};
