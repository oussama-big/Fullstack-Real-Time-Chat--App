import React, { useState } from 'react';
import { useChat } from '../hooks/useChat.jsx';
import { Sidebar } from '../components/Sidebar.jsx';
import { MessageList } from '../components/MessageList.jsx';
import { ChatInput } from '../components/ChatInput.jsx';
import { ProfilePage } from './ProfilePage.jsx';

export const ChatPage = ({ currentUser, onUpdateUser, onLogout }) => {
  const [showProfile, setShowProfile] = useState(false);
  const { messages, contacts, selectedContact, setSelectedContact, typingContact, unreadCounts, setUnreadCounts, isConnected, sendMessage } = useChat(currentUser);

  const handleContactSelect = (contactName) => {
    setShowProfile(false); setSelectedContact(contactName); setUnreadCounts(prev => ({ ...prev, [contactName]: 0 }));
  };

  const getChatHeaderInfo = () => {
    if (selectedContact === "Global") return { name: "Salon Global", pic: null, isGlobal: true };
    const safeContacts = Array.isArray(contacts) ? contacts : [];
    const c = safeContacts.find(c => c && c.username === selectedContact);
    return { name: selectedContact, pic: c?.profilePic, isGlobal: false };
  };

  const headerInfo = getChatHeaderInfo();

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, display: 'flex', width: '100vw', height: '100vh', backgroundColor: 'var(--background)', overflow: 'hidden', fontFamily: 'sans-serif' }}>
      <Sidebar currentUser={currentUser} contacts={contacts} selectedContact={selectedContact} unreadCounts={unreadCounts} onContactSelect={handleContactSelect} onShowProfile={() => setShowProfile(true)} onLogout={onLogout} />
      {showProfile ? (
        <ProfilePage currentUser={currentUser} onSave={(updatedUser) => { onUpdateUser(updatedUser); setShowProfile(false); }} onCancel={() => setShowProfile(false)} />
      ) : (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--chat)' }}>
          <div style={{ backgroundColor: 'var(--sidebarHeader)', padding: '15px 20px', borderBottom: '1px solid var(--sidebarBorder)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: headerInfo.isGlobal ? '#28a745' : '#6c757d', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: '16px', overflow: 'hidden' }}>
                {headerInfo.isGlobal ? "🌍" : (headerInfo.pic ? <img src={headerInfo.pic} alt="pic" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : headerInfo.name?.charAt(0).toUpperCase())}
              </div>
              <h2 style={{ margin: 0, fontSize: '18px', color: 'var(--text)' }}>{headerInfo.name}</h2>
            </div>
            <span style={{ fontSize: '12px', padding: '4px 10px', borderRadius: '12px', backgroundColor: isConnected ? 'rgba(40,167,69,0.2)' : 'rgba(220,53,69,0.2)', color: isConnected ? '#28a745' : '#dc3545', fontWeight: 'bold' }}>{isConnected ? "Connecté" : "Hors ligne"}</span>
          </div>
          <MessageList messages={messages} currentUser={currentUser} selectedContact={selectedContact} typingContact={typingContact} />
          <ChatInput isConnected={isConnected} currentUser={currentUser} selectedContact={selectedContact} sendMessageToSocket={sendMessage} />
        </div>
      )}
    </div>
  );
};
