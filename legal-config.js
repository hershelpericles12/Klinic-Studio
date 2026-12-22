/* =====================================================================
   CONFIGURATION LÉGALE — Klinic Studio

   C'est le SEUL fichier à compléter pour : les pages légales
   (mentions-legales.html, confidentialite.html, conditions.html),
   le formulaire de rendez-vous (seuil d'âge, version de la politique)
   et l'avertissement affiché dans l'espace admin.

   Remplace chaque marqueur « à compléter » (entre crochets, en capitales)
   par l'information réelle, entre guillemets simples.
   Avant la mise en ligne, lance dans le dossier du site :
       grep -rIn "À COMPLÉTER" . --exclude-dir=.git
   Aucune ligne ne doit s'afficher.

   Les textes des pages sont des MODÈLES : à faire valider par un
   juriste local avant publication.
   ===================================================================== */
window.KS_CONFIG = {
  // --- Éditeur du site ---
  nomCommercial: 'Klinic Studio',
  raisonSociale: '[À COMPLÉTER]',          // nom ou raison sociale
  statut: '[À COMPLÉTER]',                 // ex. entreprise individuelle, SARL…
  adresse: '[À COMPLÉTER]',
  email: '[À COMPLÉTER]',
  telephone: '+229 01 53 38 41 18',        // à confirmer
  telephoneLien: '+2290153384118',
  whatsapp: '2290153384118',               // chiffres seulement (bouton WhatsApp des pages légales)
  ifu: '[À COMPLÉTER]',
  rccm: '[À COMPLÉTER]',
  responsablePublication: '[À COMPLÉTER]',

  // --- Hébergement (vérifie l'adresse de l'hébergeur avant publication) ---
  hebergeur: {
    nom: 'GitHub Pages (GitHub, Inc.)',
    adresse: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis',
    site: 'https://pages.github.com'
  },

  // --- Services tiers utilisés par le site ---
  services: [
    { nom: 'Firebase (Google LLC)', usage: 'base de données des demandes de rendez-vous, du catalogue et des réglages du site ; chargement des scripts du site' },
    { nom: 'Cloudinary', usage: 'hébergement et diffusion des photos du site (bijoux, équipe)' },
    { nom: 'WhatsApp (groupe Meta)', usage: 'messagerie utilisée à votre initiative pour commander un bijou ou échanger avec le studio' }
  ],

  // --- Réseaux sociaux (affichés dans le menu seulement s'ils sont renseignés ; adresses en https) ---
  reseaux: { instagram: '', facebook: '', tiktok: '' },

  // --- Formulaire de rendez-vous ---
  seuilAge: 18,                            // âge minimum de la déclaration
  policyVersion: '1.0',                    // à changer quand la politique de confidentialité change
  dateMiseAJour: '[À COMPLÉTER]',          // date de la dernière mise à jour des pages légales

  // --- Données personnelles ---
  dureeConservationMois: 12,               // à valider ; doit rester cohérente avec la purge de l'admin

  // --- Conditions de vente et de rendez-vous : décisions de la gérante ---
  paiement: '[À COMPLÉTER]',               // modes et moment du paiement, acompte éventuel
  livraison: '[À COMPLÉTER]',              // zones, délais, frais
  retours: '[À COMPLÉTER]',                // retours, échanges, remboursements
  reclamations: '[À COMPLÉTER]',           // comment et sous quel délai réclamer
  annulationRdv: '[À COMPLÉTER]',          // règles d'annulation d'un rendez-vous
  reportRdv: '[À COMPLÉTER]',              // règles de report d'un rendez-vous
  regleMineurs: '[À COMPLÉTER]',           // règle applicable aux mineurs (décision de la gérante)
  juridiction: '[À COMPLÉTER]'             // tribunal ou juridiction compétente
};
