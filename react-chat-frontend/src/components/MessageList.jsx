import React, { useEffect, useRef } from 'react';
import { MessageItem } from './MessageItem.jsx';
import { TypingIndicator } from './TypingIndicator.jsx';

export const MessageList = ({ messages, currentUser, selectedContact, typingContact }) => {
  const messagesEndRef = useRef(null);
  const safeMessages = Array.isArray(messages) ? messages : [];
  
  const displayedMessages = safeMessages.filter(msg => {
    if (!msg) return false;
    const senderName = msg.user || msg.sender;
    if (selectedContact === "Global") return !msg.recipient; 
    return (senderName === currentUser?.username && msg.recipient === selectedContact) || 
           (senderName === selectedContact && msg.recipient === currentUser?.username);
  });

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [displayedMessages, typingContact]);

  return (
    <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
      {displayedMessages.length === 0 && <div style={{ textAlign: 'center', color: 'var(--textMuted)', margin: 'auto' }}>Aucun message.</div>}
      {displayedMessages.map((msg, index) => <MessageItem key={index} msg={msg} isMe={msg.user === currentUser?.username} />)}
      <TypingIndicator typingContact={typingContact} />
      <div ref={messagesEndRef} />
    </div>
  );
};