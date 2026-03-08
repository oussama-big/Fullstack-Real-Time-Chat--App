package com.example.demo.controllers; // Vérifiez votre package

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;


    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody User request) {

        // 1. Vérifier si l'EMAIL existe déjà
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("Erreur : Cet email est déjà utilisé !");
        }

        User existingUser = userRepository.findByUsername(request.getUsername()).orElse(null);
        if (existingUser != null) {
            return ResponseEntity.badRequest().body("Erreur : Ce pseudo est déjà pris !");
        }
        
        
        request.setOnline(false);
        userRepository.save(request);

        messagingTemplate.convertAndSend("/topic/users", request);

        return ResponseEntity.ok("Utilisateur enregistré avec succès !");
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody User loginRequest) {
        User foundUser = userRepository.findByEmail(loginRequest.getEmail()).orElse(null);
        
        if (foundUser!=null && foundUser.getPassword().equals(loginRequest.getPassword())) {
            return ResponseEntity.ok(foundUser); // Connexion réussie !
        }
        return ResponseEntity.status(401).body("Erreur : Email ou mot de passe incorrect.");
    }
}