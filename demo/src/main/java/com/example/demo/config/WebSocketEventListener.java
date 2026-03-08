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


    @EventListener
    public void handleWebSocketDisconnectListener(SessionDisconnectEvent event) {
        StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());
        
      
        String username = (String) headerAccessor.getSessionAttributes().get("username");
        
        if (username != null) {
            
            userRepository.findByUsername(username).ifPresent(user -> {
                user.setOnline(false);
                userRepository.save(user);
                
                
                messagingTemplate.convertAndSend("/topic/users", user);
            });
        }
    }
}