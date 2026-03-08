# 💬 This Dope Real-Time Chat App

![React](https://img.shields.io/badge/Frontend-React.js-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Spring Boot](https://img.shields.io/badge/Backend-Spring_Boot-6DB33F?style=for-the-badge&logo=spring&logoColor=white)
![MySQL](https://img.shields.io/badge/Database-MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Docker](https://img.shields.io/badge/DevOps-Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

Yo! 👋 Just built this crazy full-stack chat app using React and Spring Boot. It's super smooth, chats in real-time with WebSockets, and the best part? Zero setup headaches cuz I threw it all in Docker. Just run it and boom, it works lol!

> 💡 **Demo / Screenshots:** *(Drop a little GIF or a YouTube/LinkedIn vid here to show how sick it looks!)*

## ✨ The cool stuff (Features)

* **⚡ Real-Time:** Super fast thanks to WebSockets (STOMP/SockJS). No need to refresh the page!
* **🔒 Public & DMs:** Drop ur best comments in the global room or slide into DMs for the gossip.
* **🟢 U there?:** See who's online instantly with the magic green dot.
* **🖼️ Pic sharing:** Share ur best memes straight in the chat (everything's Base64 encoded, nbd).
* **🎨 Dark/Light Mode:** So u don't burn ur eyes at night (saves ur prefs in the browser for next time).
* **👤 Pimp ur Profile:** Change ur username and avi whenever u want.
* **🐳 Zero Config:** Docker Compose does all the dirty work for u.

## 🛠️ What did I build this with?

### The Front (The pretty stuff)
* **React.js** (Packed with Hooks and Context API to handle the theme)
* **SockJS & STOMP.js** (For the chit-chat)
* **Pure CSS** (CSS variables and Flexbox, bro)

### The Back (The brains)
* **Java 17+ / Spring Boot 3** (The timeless classic)
* **Spring WebSocket** (The real-time magic maker)
* **Spring Data JPA / Hibernate** (Talkin' to the DB without the headache)
* **RESTful API**

### Infra & Data
* **MySQL 8.0**
* **Docker & Docker Compose** 🐳
* **Nginx** (Web server hiding in the React container)

## 🚀 How u run this at home?

The best part about this project is u literally don't need to install ANYTHING except Docker. No Java, no Node, no hassle.

### U just need:
* [Docker Desktop](https://www.docker.com/products/docker-desktop) (running in the bg)
* Git

### Let's go:

**1. Clone the repo:**
```bash
git clone [https://github.com/UR_USERNAME/real-time-chat-app.git](https://github.com/UR_USERNAME/real-time-chat-app.git)
cd real-time-chat-app
