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

    // NOUVEAU : Injection de l'outil pour envoyer des messages dynamiquement
    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    // NOUVEAU : Injection de la base de données
    @Autowired
    private ChatMessageRepository chatMessageRepository;

    @Autowired
    private UserRepository userRepository;



    // 1. @MessageMapping: React will send messages to "/app/chat.sendMessage"
    // 2. @SendTo: Spring Boot takes that message and immediately broadcasts it to everyone listening to "/topic/public"
    @MessageMapping("/chat.sendMessage")
    @SendTo("/topic/public")
    public ChatMessage broadcastMessage(@Payload ChatMessage chatMessage) {
        // On sauvegarde le message dans MySQL/H2 avant de le diffuser !
        chatMessageRepository.save(chatMessage);
        return chatMessage;
    }

    // NOUVEAU : Route pour les messages privés
    @MessageMapping("/chat.privateMessage")
    public ChatMessage sendPrivateMessage(@Payload ChatMessage chatMessage) {
        // On sauvegarde en base de données
        chatMessageRepository.save(chatMessage);
        
        // On envoie au destinataire
        messagingTemplate.convertAndSend("/topic/private." + chatMessage.getRecipient(), chatMessage);
        // On se l'envoie à nous-même pour qu'il s'affiche
        messagingTemplate.convertAndSend("/topic/private." + chatMessage.getUser(), chatMessage);
        return chatMessage;
    }

    // NOUVEAU : Route pour l'indicateur "est en train d'écrire..."
    @MessageMapping("/chat.typing")
    public void typing(@Payload ChatMessage chatMessage) {
        if (chatMessage.getRecipient() == null) {
            messagingTemplate.convertAndSend("/topic/typing", chatMessage);
        } else {
            messagingTemplate.convertAndSend("/topic/private.typing." + chatMessage.getRecipient(), chatMessage);
        }
    }

    // --- CORRECTION DE L'HISTORIQUE ---

    // 1. Route sécurisée pour l'historique du salon GLOBAL
    @GetMapping("/api/chat/history/global")
    public List<ChatMessage> getGlobalHistory() {
        return chatMessageRepository.findByRecipientIsNull();
    }

    // 2. Route sécurisée pour l'historique PRIVÉ entre deux utilisateurs
    @GetMapping("/api/chat/history/private/{user1}/{user2}")
    public List<ChatMessage> getPrivateHistory(@PathVariable String user1, @PathVariable String user2) {
        // Retourne uniquement la conversation entre user1 et user2
        return chatMessageRepository.findPrivateMessages(user1, user2);
    }

     @MessageMapping("/chat.readReceipt")
    public void readReceipt(@Payload ChatMessage chatMessage) {
        // user = celui qui a envoyé le message au départ
        // recipient = celui qui vient d'ouvrir la conversation et de lire
        chatMessageRepository.markMessagesAsRead(chatMessage.getUser(), chatMessage.getRecipient());

        // On avertit l'expéditeur initial que ses messages ont été lus (pour colorer ses ✓✓ en bleu)
        messagingTemplate.convertAndSend("/topic/private.read." + chatMessage.getUser(), chatMessage);
    }

    @MessageMapping("/user.addUser")
    public void addUser(@Payload ChatMessage chatMessage, SimpMessageHeaderAccessor headerAccessor) {
        // 1. On mémorise la session WebSocket
        headerAccessor.getSessionAttributes().put("username", chatMessage.getUser());
        
        // 2. On cherche l'utilisateur et on le met EN LIGNE (Vert)
        userRepository.findByUsername(chatMessage.getUser()).ifPresent(user -> {
            user.setOnline(true);
            userRepository.save(user);
            
            // 3. On avertit tout le monde pour allumer le point vert sur leurs écrans !
            messagingTemplate.convertAndSend("/topic/users", user);
        });
    }
}