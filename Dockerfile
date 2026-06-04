# Utilisation d'une image de base légère pour Node.js
FROM node:18-alpine

# Définition du répertoire de travail dans le conteneur
WORKDIR /usr/src/app

# Copie des fichiers de configuration package.json pour installer les dépendances en premier (optimisation du cache Docker)
COPY package*.json ./

# Installation des dépendances de l'application
RUN npm install

# Copie du reste des fichiers de l'application dans le conteneur
COPY . .

# Exposition du port 3000 (port d'écoute de notre application Express)
EXPOSE 3000

# Commande pour démarrer l'application Express.js
CMD ["npm", "start"]
