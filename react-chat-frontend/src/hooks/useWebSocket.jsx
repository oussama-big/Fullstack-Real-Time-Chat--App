import React, { useState, useEffect, useRef } from 'react';



export const useWebSocket = (username, hasJoined, callbacks) => {
  const stompClientRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!hasJoined) return;

    let client = null;

    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) resolve();
        else {
          const script = document.createElement('script');
          script.src = src;
          script.async = true;
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        }
      });
    };

    const initWebSocket = () => {
      Promise.all([
        loadScript('https://cdn.jsdelivr.net/npm/sockjs-client@1/dist/sockjs.min.js'),
        loadScript('https://cdn.jsdelivr.net/npm/@stomp/stompjs@7.0.0/bundles/stomp.umd.min.js')
      ]).then(() => {
        if (!window.StompJs || !window.SockJS) return;

        client = new window.StompJs.Client({
          webSocketFactory: () => new window.SockJS('http://localhost:8080/ws'),
          reconnectDelay: 5000,
          onConnect: () => {
            console.log("Connecté au WebSocket!");
            setIsConnected(true);

            // Annoncer la connexion
            client.publish({
              destination: '/app/user.addUser',
              body: JSON.stringify({ user: username, text: "JOIN" })
            });

            // S'abonner aux messages globaux
            client.subscribe('/topic/public', (message) => {
              callbacks.onMessageReceived(JSON.parse(message.body), "Global");
            });

            // S'abonner aux messages privés
            client.subscribe(`/topic/private.${username}`, (message) => {
              callbacks.onMessageReceived(JSON.parse(message.body), "Private");
            });

            // S'abonner aux indicateurs de frappe
            client.subscribe('/topic/typing', (message) => {
              callbacks.onTypingReceived(JSON.parse(message.body), "Global");
            });
            client.subscribe(`/topic/private.typing.${username}`, (message) => {
              callbacks.onTypingReceived(JSON.parse(message.body), "Private");
            });

            // S'abonner aux statuts utilisateurs
            client.subscribe('/topic/users', (message) => {
              callbacks.onUserUpdated(JSON.parse(message.body));
            });
          },
          onWebSocketClose: () => setIsConnected(false)
        });

        stompClientRef.current = client;
        client.activate();
      });
    };

    initWebSocket();
    return () => { if (client) client.deactivate(); };
  }, [hasJoined, username]); // Ne s'exécute qu'à la connexion

  const sendMessage = (destination, messageBody) => {
    if (stompClientRef.current && stompClientRef.current.connected) {
      stompClientRef.current.publish({ destination, body: JSON.stringify(messageBody) });
    }
  };

  return { isConnected, sendMessage };
};