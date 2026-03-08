package com.example.demo.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

import com.example.demo.repository.UserRepository;

@Component
public class WebSocketEventListener {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @Autowired
    private UserRepository userRepository;

    // Cette fonction se déclenche TOUTE SEULE quand le tuyau WebSocket est cassé (ex: onglet fermé)
    @EventListener
    public void handleWebSocketDisconnectListener(SessionDisconnectEvent event) {
        StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());
        
        // On va chercher dans les "poches" de la session qui c'était
        String username = (String) headerAccessor.getSessionAttributes().get("username");
        
        if (username != null) {
            // S'il est trouvé, on le met HORS LIGNE
            userRepository.findByUsername(username).ifPresent(user -> {
                user.setOnline(false);
                userRepository.save(user);
                
                // On avertit tous les autres utilisateurs !
                messagingTemplate.convertAndSend("/topic/users", user);
            });
        }
    }
}