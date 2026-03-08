import React, { useState } from 'react';
import { AuthPage } from './pages/AuthPage.jsx';
import { ChatPage } from './pages/ChatPage.jsx';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);

  if (!currentUser) {
    return <AuthPage onLoginSuccess={(userData) => setCurrentUser(userData)} />;
  }

  return (
    <ChatPage 
      currentUser={currentUser} 
      onUpdateUser={(updatedUser) => setCurrentUser(updatedUser)} 
      onLogout={() => setCurrentUser(null)} 
    />
  );
}