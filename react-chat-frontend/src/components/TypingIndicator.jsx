import React from 'react';

export const TypingIndicator = ({ typingContact }) => {
  if (!typingContact) return null;
  return <div style={{ fontSize: '12px', color: '#00a884', fontStyle: 'italic', marginBottom: '15px' }}>{typingContact} est en train d'écrire...</div>;
};