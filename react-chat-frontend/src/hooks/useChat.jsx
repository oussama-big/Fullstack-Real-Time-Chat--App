import { useState, useEffect, useRef } from 'react';
import { userService } from '../services/userService.jsx';
import { chatService } from '../services/chatService.jsx';
import { useWebSocket } from '../hooks/useWebSocket.jsx';

export const useChat = (currentUser) => {
  const [messages, setMessages] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState("Global");
  const [typingContact, setTypingContact] = useState("");
  const [unreadCounts, setUnreadCounts] = useState({});
  const typingTimeoutRef = useRef(null);

  // Charger les contacts et l'historique initial
  useEffect(() => {
    if (!currentUser) return;
    userService.getAllUsers()
      .then(setContacts)
      .catch(console.error);
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) return;
    chatService.getHistory(currentUser.username, selectedContact)
      .then(setMessages)
      .catch(console.error);
  }, [currentUser, selectedContact]);

  const showTypingIndicator = (user) => {
    setTypingContact(user);
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => setTypingContact(""), 2000);
  };

  // Initialisation du WebSocket avec les Callbacks
  const { isConnected, sendMessage } = useWebSocket(
    currentUser?.username, 
    !!currentUser, 
    {
      onMessageReceived: (msg, type) => {
        setMessages(prev => [...prev, msg]);
        
        // Gestion des non-lus
        if (msg.user !== currentUser.username && msg.user !== "Système" && msg.user !== "System") {
          if (type === "Global" && selectedContact !== "Global") {
            setUnreadCounts(prev => ({ ...prev, "Global": (prev["Global"] || 0) + 1 }));
          } else if (type === "Private" && selectedContact !== msg.user) {
            setUnreadCounts(prev => ({ ...prev, [msg.user]: (prev[msg.user] || 0) + 1 }));
          }
        }
      },
      onTypingReceived: (data, type) => {
        if (data.user !== currentUser.username) {
          if (type === "Global" && selectedContact === "Global") showTypingIndicator(data.user);
          if (type === "Private" && selectedContact === data.user) showTypingIndicator(data.user);
        }
      },
      onUserUpdated: (incomingUser) => {
        setContacts(prev => {
          const idx = prev.findIndex(c => c.username === incomingUser.username);
          if (idx >= 0) {
            const newContacts = [...prev];
            newContacts[idx] = incomingUser;
            return newContacts;
          }
          return [...prev, incomingUser];
        });
      }
    }
  );

  return {
    messages, contacts, selectedContact, setSelectedContact, 
    typingContact, unreadCounts, setUnreadCounts, 
    isConnected, sendMessage
  };
};