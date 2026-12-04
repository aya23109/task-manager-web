# Image de base : un serveur web prêt à l'emploi
FROM nginx:1.30-alpine

# Copier les fichiers de production
FROM nginx:1.30-alpine
COPY dist/ /usr/share/nginx/html/
EXPOSE 80

# Le serveur écoute sur le port 80
EXPOSE 80