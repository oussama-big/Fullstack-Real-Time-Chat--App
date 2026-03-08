package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.entity.ChatMessage;

import java.util.List;

import jakarta.transaction.Transactional;

public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long>{

    List<ChatMessage> findByRecipientIsNull();

    // 2. Récupérer l'historique privé précis entre l'utilisateur A et l'utilisateur B
    @Query("SELECT m FROM ChatMessage m WHERE (m.user = :userA AND m.recipient = :userB) OR (m.user = :userB AND m.recipient = :userA)")
    List<ChatMessage> findPrivateMessages(@Param("userA") String userA, @Param("userB") String userB);

    @Modifying
    @Transactional
    @Query("UPDATE ChatMessage m SET m.isRead = true WHERE m.user = :sender AND m.recipient = :recipient AND m.isRead = false")
    void markMessagesAsRead(@Param("sender") String sender, @Param("recipient") String recipient);
}

