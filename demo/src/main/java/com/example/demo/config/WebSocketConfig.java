package com.example.demo.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketTransportRegistration;
import org.springframework.web.socket.server.standard.ServletServerContainerFactoryBean;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        // 1. Le point d'entrée pour React
        registry.addEndpoint("/ws")
                .setAllowedOriginPatterns("*")
                .withSockJS();
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        // 2. Le haut-parleur : Les messages envoyés à /topic sont diffusés à tous
        registry.enableSimpleBroker("/topic");
        
        // 3. La boîte de réception : Les messages de React vers Spring doivent commencer par /app
        registry.setApplicationDestinationPrefixes("/app");
    }

    // --- CORRECTION POUR LES IMAGES ---
    
    // Étape 1 : On augmente la limite de STOMP (le protocole de messagerie)
    @Override
    public void configureWebSocketTransport(WebSocketTransportRegistration registry) {
        // Limite à 10 Mo pour autoriser les images Base64
        registry.setMessageSizeLimit(10 * 1024 * 1024);
        registry.setSendBufferSizeLimit(10 * 1024 * 1024);
        registry.setSendTimeLimit(20000); 
    }

    // Étape 2 : On augmente la limite de Tomcat (le serveur web en dessous)
    @Bean
    public ServletServerContainerFactoryBean createWebSocketContainer() {
        ServletServerContainerFactoryBean container = new ServletServerContainerFactoryBean();
        container.setMaxTextMessageBufferSize(10 * 1024 * 1024); // 10 Mo pour le texte (Base64 est du texte)
        container.setMaxBinaryMessageBufferSize(10 * 1024 * 1024); // 10 Mo pour le binaire
        return container;
    }
}