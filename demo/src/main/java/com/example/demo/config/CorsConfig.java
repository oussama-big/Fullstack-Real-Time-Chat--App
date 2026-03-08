package com.example.demo.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;


@Configuration
public class CorsConfig {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                // Appliquer cette règle à TOUTES les routes de l'API
                registry.addMapping("/**")
                        // Autoriser spécifiquement l'origine de votre Frontend Docker (et le dev local si besoin)
                        .allowedOrigins("http://localhost", "http://localhost:80", "http://localhost:5173")
                        // Autoriser ces méthodes HTTP
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                        // Autoriser tous les en-têtes
                        .allowedHeaders("*")
                        // Autoriser l'envoi de cookies/credentials si nécessaire
                        .allowCredentials(true);
            }
        };
    }
}
