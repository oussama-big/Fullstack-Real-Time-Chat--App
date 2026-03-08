# --- Étape 1 : Construction ---
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# --- Étape 2 : Serveur Web ---
FROM nginx:alpine
# Copie les fichiers construits par React vers Nginx
COPY --from=build /app/dist /usr/share/nginx/html
# Copie une configuration spéciale pour Nginx (pour gérer les URL React)
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]