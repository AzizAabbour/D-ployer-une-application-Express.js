const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Configuration pour servir les fichiers statiques (ex. CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware pour décoder les données POST des formulaires
app.use(express.urlencoded({ extended: true }));

// Layout réutilisable pour structurer nos pages HTML de façon élégante
const renderPage = (title, content, activeRoute) => {
  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | Express Docker App</title>
  <link rel="stylesheet" href="/style.css">
  <!-- Google Fonts: Inter -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
  <div class="container">
    <nav>
      <a href="/" class="${activeRoute === 'home' ? 'active' : ''}">Accueil</a>
      <a href="/about" class="${activeRoute === 'about' ? 'active' : ''}">À propos</a>
      <a href="/contact" class="${activeRoute === 'contact' ? 'active' : ''}">Contact</a>
      <a href="/users" class="${activeRoute === 'users' ? 'active' : ''}">Utilisateurs</a>
    </nav>
    <main>
      ${content}
    </main>
  </div>
</body>
</html>
  `;
};

// Route Home (/)
app.get('/', (req, res) => {
  const content = `
    <h1>Bienvenue</h1>
    <p>Bienvenue dans mon application Docker</p>
  `;
  res.send(renderPage('Accueil', content, 'home'));
});

// Route About (/about)
app.get('/about', (req, res) => {
  const content = `
    <h1>À propos</h1>
    <p>Cette application utilise Express.js et Docker.</p>
  `;
  res.send(renderPage('À propos', content, 'about'));
});

// Route Contact (/contact) - GET
app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// Route Contact (/contact) - POST
app.post('/contact', (req, res) => {
  const content = `
    <h1>Formulaire envoyé</h1>
    <div class="success-message">Formulaire envoyé avec succès</div>
    <p style="margin-top: 1.5rem;">
      <a href="/contact" style="color: var(--primary-color); text-decoration: none;">Retour au formulaire</a>
    </p>
  `;
  res.send(renderPage('Contact Succès', content, 'contact'));
});

// Route Users (/users)
app.get('/users', (req, res) => {
  const content = `
    <h1>Utilisateurs</h1>
    <p>Liste des membres enregistrés :</p>
    <ul>
      <li>Ahmed</li>
      <li>Sara</li>
      <li>Youssef</li>
    </ul>
  `;
  res.send(renderPage('Utilisateurs', content, 'users'));
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur le port ${PORT}`);
});
