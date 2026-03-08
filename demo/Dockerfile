# Utilise une image légère avec Java 25 (pour correspondre à votre version 69.0)
FROM eclipse-temurin:25-jdk-alpine

WORKDIR /app

# Copie le fichier .jar construit (Spring Boot)
COPY target/*.jar app.jar

EXPOSE 8080

# Lance l'application Java
ENTRYPOINT ["java", "-jar", "app.jar"]
