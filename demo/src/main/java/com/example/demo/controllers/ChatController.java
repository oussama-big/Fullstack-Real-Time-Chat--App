package com.example.demo.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.ChatMessage;
import com.example.demo.repository.ChatMessageRepository;
import com.example.demo.repository.UserRepository;







@RestController
public class ChatController {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    
    @Autowired
    private ChatMessageRepository chatMessageRepository;

    @Autowired
    private UserRepository userRepository;



    
    @MessageMapping("/chat.sendMessage")
    @SendTo("/topic/public")
    public ChatMessage broadcastMessage(@Payload ChatMessage chatMessage) {
        chatMessageRepository.save(chatMessage);
        return chatMessage;
    }

    @MessageMapping("/chat.privateMessage")
    public ChatMessage sendPrivateMessage(@Payload ChatMessage chatMessage) {
        chatMessageRepository.save(chatMessage);
        
        messagingTemplate.convertAndSend("/topic/private." + chatMessage.getRecipient(), chatMessage);
        messagingTemplate.convertAndSend("/topic/private." + chatMessage.getUser(), chatMessage);
        return chatMessage;
    }

    @MessageMapping("/chat.typing")
    public void typing(@Payload ChatMessage chatMessage) {
        if (chatMessage.getRecipient() == null) {
            messagingTemplate.convertAndSend("/topic/typing", chatMessage);
        } else {
            messagingTemplate.convertAndSend("/topic/private.typing." + chatMessage.getRecipient(), chatMessage);
        }
    }


    @GetMapping("/api/chat/history/global")
    public List<ChatMessage> getGlobalHistory() {
        return chatMessageRepository.findByRecipientIsNull();
    }

    @GetMapping("/api/chat/history/private/{user1}/{user2}")
    public List<ChatMessage> getPrivateHistory(@PathVariable String user1, @PathVariable String user2) {
        return chatMessageRepository.findPrivateMessages(user1, user2);
    }

     @MessageMapping("/chat.readReceipt")
    public void readReceipt(@Payload ChatMessage chatMessage) {
       
        chatMessageRepository.markMessagesAsRead(chatMessage.getUser(), chatMessage.getRecipient());

        messagingTemplate.convertAndSend("/topic/private.read." + chatMessage.getUser(), chatMessage);
    }

    @MessageMapping("/user.addUser")
    public void addUser(@Payload ChatMessage chatMessage, SimpMessageHeaderAccessor headerAccessor) {
        headerAccessor.getSessionAttributes().put("username", chatMessage.getUser());
        
        userRepository.findByUsername(chatMessage.getUser()).ifPresent(user -> {
            user.setOnline(true);
            userRepository.save(user);
            
            messagingTemplate.convertAndSend("/topic/users", user);
        });
    }
}