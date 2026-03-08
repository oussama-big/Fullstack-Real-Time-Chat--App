package com.example.demo.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import lombok.Data;


@Entity
@Table(name = "users")
@Data
public class User {

    @Id    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false)
    private String password;



    @Column(columnDefinition = "LONGTEXT")
    private String email;
    
    @Lob
    @Column(columnDefinition = "LONGTEXT") // Obligatoire car une image Base64 est un texte très très long !
    private String profilePic;

    @Column(name = "is_online")
    private Boolean online = false;

}
