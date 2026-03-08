package com.example.demo.controllers;// Vérifiez votre package

import java.util.List; // Vérifiez vos imports

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;



@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;


    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
    
    // NOUVEAU : Route pour mettre à jour le profil (Email + Photo)
    @Transactional
    @PutMapping("/{username}")
    public ResponseEntity<?> updateUserProfile(@PathVariable String username, @RequestBody User updatedData) {
        User user = userRepository.findByUsername(username).orElse(null); // Assurez-vous d'avoir cette méthode dans UserRepository
        
        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        // On met à jour l'email et la photo
        user.setEmail(updatedData.getEmail());
        user.setProfilePic(updatedData.getProfilePic());
        //user.setUsername(updatedData.getUsername());
        
        
        userRepository.save(user);
        
        messagingTemplate.convertAndSend("/topic/users", user);
        return ResponseEntity.ok("Profil mis à jour avec succès !");
    }
        
}