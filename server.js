// ============================================
// SERVEUR NODE.JS AVEC EXPRESS
// ============================================

const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// ===== CONFIGURATION =====

// Moteur de template EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Dossier public (fichiers statiques)
app.use(express.static(path.join(__dirname, 'public')));

// Pour analyser les données des formulaires
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// ============================================
// DONNÉES DYNAMIQUES
// ============================================

const siteData = {
  name: 'Luckson',
  title: 'Développeur Web',
  description: 'Étudiant passionné par la création de sites modernes, responsives et élégants. Je transforme vos idées en réalité numérique.',
  photo: '/images/ma-photo.jpg',
  badge: '10+ projets',
  email: 'lucksoncharles25@gmail.com',
  phone: '+243 975 998 227',
  location: 'Kolwezi, RDC',
  year: new Date().getFullYear()
};

const services = [
  {
    id: 1,
    icon: 'fa-code',
    title: 'Développement Web',
    description: 'Création de sites vitrines, e-commerce et applications web modernes.',
    features: ['HTML / CSS / JavaScript', 'React / Vue.js', 'Sites responsives']
  },
  {
    id: 2,
    icon: 'fa-paint-brush',
    title: 'Design UI/UX',
    description: "Conception d'interfaces élégantes, intuitives et centrées sur l'utilisateur.",
    features: ['Maquettes Figma / Adobe XD', 'Design responsive', 'Tests utilisateurs']
  },
  {
    id: 3,
    icon: 'fa-mobile-alt',
    title: 'Applications Mobile',
    description: "Développement d'applications mobiles natives et hybrides.",
    features: ['React Native', 'Flutter', 'UI adaptée aux mobiles']
  },
  {
    id: 4,
    icon: 'fa-database',
    title: 'Base de données',
    description: 'Conception et gestion de bases de données performantes.',
    features: ['SQL / NoSQL', 'MongoDB / MySQL', 'Optimisation de requêtes']
  },
  {
    id: 5,
    icon: 'fa-cloud-upload-alt',
    title: 'Déploiement & Hébergement',
    description: 'Mise en ligne de vos projets sur des serveurs fiables et sécurisés.',
    features: ['AWS / Vercel / Netlify', 'Gestion de domaine', 'Sécurité & SSL']
  },
  {
    id: 6,
    icon: 'fa-cogs',
    title: 'Maintenance & Support',
    description: 'Suivi et amélioration continue de vos projets pour garantir leur pérennité.',
    features: ['Mises à jour régulières', 'Dépannage rapide', 'Évolutivité']
  }
];

const projects = [
  {
    id: 1,
    title: 'Boutique E-commerce',
    category: 'web',
    image: 'images/01.ecommerce.jpg',
    description: 'Boutique en ligne avec panier et paiement',
    tech: ['React', 'Node.js', 'MongoDB']
  },
  {
    id: 2,
    title: 'App Fitness',
    category: 'design',
    image: 'images/02.application_mobile.jpg',
    description: 'Application mobile de fitness',
    tech: ['Figma', 'Adobe XD']
  },
  {
    id: 3,
    title: 'DeliverEat',
    category: 'mobile',
    image: 'images/03.livraison.jpg',
    description: 'Application de livraison de repas',
    tech: ['React Native', 'Firebase']
  },
  {
    id: 4,
    title: 'Portfolio Photo',
    category: 'web',
    image: 'images/04.desegn_photo.jpeg',
    description: "Portfolio d'un photographe",
    tech: ['HTML', 'CSS', 'JavaScript']
  },
  {
    id: 5,
    title: 'Dashboard Analytics',
    category: 'design',
    image: 'images/05.tableau_debord.jpg',
    description: 'Tableau de bord analytics',
    tech: ['Figma', 'UI/UX']
  },
  {
    id: 6,
    title: 'ChatApp',
    category: 'mobile',
    image: 'images/06.application_chat.jpg',
    description: 'Application de messagerie en temps réel',
    tech: ['Flutter', 'Firebase']
  }
];

const socialLinks = [
  { name: 'github', icon: 'fa-github', url: '#' },
  { name: 'linkedin', icon: 'fa-linkedin', url: '#' },
  { name: 'twitter', icon: 'fa-twitter', url: '#' },
  { name: 'instagram', icon: 'fa-instagram', url: '#' }
];

const navLinks = [
  { name: 'Accueil', url: '/' },
  { name: 'Services', url: '/services' },
  { name: 'Portfolio', url: '/portfolio' },
  { name: 'Contact', url: '/contact' }
];

const metiers = [
  '<i class="fas fa-code"></i> Codeur',
  '<i class="fas fa-paint-brush"></i> Designer',
  '<i class="fas fa-laptop-code"></i> Développeur',
  '<i class="fas fa-lightbulb"></i> Créatif',
  '<i class="fas fa-database"></i> Intégrateur'
];


// ============================================
// ROUTES
// ============================================

// ===== PAGE ACCUEIL =====
app.get('/', (req, res) => {
  res.render('accueil', {
    title: 'Accueil',
    site: siteData,
    navLinks: navLinks,
    socialLinks: socialLinks,
    metiers: metiers,
    currentPage: '/'
  });
});

// ===== PAGE SERVICES =====
app.get('/services', (req, res) => {
  res.render('services', {
    title: 'Services',
    site: siteData,
    navLinks: navLinks,
    socialLinks: socialLinks,
    services: services,
    currentPage: '/services'
  });
});

// ===== PAGE PORTFOLIO =====
app.get('/portfolio', (req, res) => {
  const category = req.query.category || 'all';
  
  let filteredProjects = projects;
  if (category !== 'all') {
    filteredProjects = projects.filter(p => p.category === category);
  }

  res.render('portfolio', {
    title: 'Portfolio',
    site: siteData,
    navLinks: navLinks,
    socialLinks: socialLinks,
    projects: filteredProjects,
    allProjects: projects,
    currentCategory: category,
    currentPage: '/portfolio'
  });
});

// ===== PAGE CONTACT =====
app.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact',
    site: siteData,
    navLinks: navLinks,
    socialLinks: socialLinks,
    currentPage: '/contact'
  });
});

// ===== TRAITEMENT DU FORMULAIRE DE CONTACT =====
app.post('/contact', (req, res) => {
  const { nom, email, sujet, message } = req.body;
  
  console.log('📩 Nouveau message reçu :');
  console.log(`   Nom: ${nom}`);
  console.log(`   Email: ${email}`);
  console.log(`   Sujet: ${sujet}`);
  console.log(`   Message: ${message}`);
  
  res.render('contact', {
    title: 'Contact',
    site: siteData,
    navLinks: navLinks,
    socialLinks: socialLinks,
    success: true,
    currentPage: '/contact'
  });
});

// ===== API POUR LES PROJETS (AJAX) =====
app.get('/api/projects', (req, res) => {
  const category = req.query.category || 'all';
  
  let filteredProjects = projects;
  if (category !== 'all') {
    filteredProjects = projects.filter(p => p.category === category);
  }
  
  res.json(filteredProjects);
});

// ===== REDIRECTION 404 =====
app.use((req, res) => {
  res.status(404).render('404', {
    title: 'Page non trouvée',
    site: siteData,
    navLinks: navLinks,
    socialLinks: socialLinks,
    currentPage: '' // ← CORRECTION ICI
  });
});


// ============================================
// DÉMARRAGE DU SERVEUR
// ============================================

app.listen(port, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${port}`);
  console.log(`📁 Dossier public : ${path.join(__dirname, 'public')}`);
  console.log(`📁 Vues : ${path.join(__dirname, 'views')}`);
});