package com.example.demo.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import lombok.Data;

@Entity
@Data
public class ChatMessage {

    @Id // THIS IS MANDATORY!
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "sender")
    private String user;
    private String text;
    private String recipient;
    private String timestamp;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String imageUrl;

    @Column(name = "is_read")
    private boolean isRead = false;


}
