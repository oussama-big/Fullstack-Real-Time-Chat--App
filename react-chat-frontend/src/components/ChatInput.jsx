import React, { useState } from 'react';
import { convertToBase64 } from '../utils/fileUtils.jsx';

export const ChatInput = ({ isConnected, currentUser, selectedContact, sendMessageToSocket }) => {
  const [currentMessage, setCurrentMessage] = useState("");

  const handleTyping = (e) => {
    setCurrentMessage(e.target.value);
    if (!isConnected) return;
    sendMessageToSocket('/app/chat.typing', { user: currentUser?.username, recipient: selectedContact === "Global" ? null : selectedContact });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !isConnected) return;
    const base64Image = await convertToBase64(file);
    const chatMessage = { user: currentUser?.username, text: "📷 Image", imageUrl: base64Image, recipient: selectedContact === "Global" ? null : selectedContact, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    sendMessageToSocket(selectedContact === "Global" ? '/app/chat.sendMessage' : '/app/chat.privateMessage', chatMessage);
    e.target.value = null;
  };

  const handleSend = () => {
    if (currentMessage.trim() === "" || !isConnected) return;
    const chatMessage = { user: currentUser?.username, text: currentMessage, imageUrl: null, recipient: selectedContact === "Global" ? null : selectedContact, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    sendMessageToSocket(selectedContact === "Global" ? '/app/chat.sendMessage' : '/app/chat.privateMessage', chatMessage);
    setCurrentMessage("");
  };

  return (
    <div style={{ padding: '15px 20px', backgroundColor: 'var(--inputArea)', display: 'flex', gap: '15px', alignItems: 'center' }}>
      <label htmlFor="image-upload" style={{ cursor: 'pointer', fontSize: '24px', opacity: isConnected ? 1 : 0.5 }}>📎</label>
      <input type="file" id="image-upload" accept="image/*" style={{ display: 'none' }} onChange={handleImageUpload} disabled={!isConnected} />
      <input type="text" placeholder="Écrivez un message..." value={currentMessage} onChange={handleTyping} onKeyDown={(e) => e.key === 'Enter' && handleSend()} disabled={!isConnected} style={{ flex: 1, padding: '15px 20px', borderRadius: '25px', border: 'none', outline: 'none', backgroundColor: 'var(--inputBg)', color: 'var(--text)', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', fontSize: '15px' }} />
      <button onClick={handleSend} disabled={!isConnected || currentMessage.trim() === ""} style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: isConnected && currentMessage.trim() !== "" ? '#00a884' : '#cccccc', color: 'white', border: 'none', cursor: isConnected && currentMessage.trim() !== "" ? 'pointer' : 'not-allowed', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>➤</button>
    </div>
  );
};