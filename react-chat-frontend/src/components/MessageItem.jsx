import React from 'react';

export const MessageItem = ({ msg, isMe }) => {
  if (!msg) return null;
  const senderName = msg.user || msg.sender || "Inconnu";
  const isSystem = senderName === "Système" || senderName === "System";

  if (isSystem) return <div style={{ textAlign: 'center', margin: '15px 0' }}><span style={{ backgroundColor: 'var(--sidebarBorder)', color: 'var(--textMuted)', padding: '6px 14px', borderRadius: '15px', fontSize: '12px', fontWeight: 'bold' }}>{msg.text}</span></div>;

  return (
    <div style={{ marginBottom: '15px', display: 'flex', flexDirection: 'column', alignItems: isMe ? 'flex-end' : 'flex-start' }}>
      <span style={{ fontSize: '11px', color: 'var(--textMuted)', marginBottom: '4px', padding: '0 5px', fontWeight: 'bold' }}>{isMe ? "Vous" : senderName}</span>
      <div style={{ padding: '8px 12px', backgroundColor: isMe ? 'var(--messageMe)' : 'var(--messageOther)', color: 'var(--text)', borderRadius: '10px', borderTopRightRadius: isMe ? '0px' : '10px', borderTopLeftRadius: !isMe ? '0px' : '10px', boxShadow: '0 1px 2px rgba(0,0,0,0.1)', maxWidth: '75%', display: 'flex', flexDirection: 'column' }}>
        {msg.imageUrl && <img src={msg.imageUrl} alt="Partagé" style={{ maxWidth: '100%', maxHeight: '250px', borderRadius: '8px', marginBottom: '5px', objectFit: 'contain' }} />}
        {msg.text !== "📷 Image" && <span style={{ fontSize: '15px', lineHeight: '1.4', wordWrap: 'break-word' }}>{msg.text}</span>}
        <span style={{ fontSize: '10px', color: 'var(--textMuted)', alignSelf: 'flex-end', marginTop: '4px', marginLeft: '15px' }}>{msg.timestamp || "..."}</span>
      </div>
    </div>
  );
};
