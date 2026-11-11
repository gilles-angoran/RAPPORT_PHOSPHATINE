# Rapport Phosphatine — Documentation du projet

## 1. Objectif
Créer une application de rapport commercial terrain, conservant l'apparence du portfolio validé. Le rapport inclut les chiffres, les réalisations et leurs photographies, les difficultés, les solutions, une conclusion et un historique par date. Un responsable doit à terme consulter les rapports sur le Web sans pouvoir les modifier.

## 2. État actuel — 11 novembre 2026

**Fichier principal** : `Rapport_phosphatine.html`.

**Implémenté localement** :
- Interface HTML/CSS/JavaScript responsive de type portfolio ;
- Affichage du dernier rapport enregistré et consultation des archives ;
- Édition par modal, avec verrou d'interface `1234` (non sécurisé côté serveur) ;
- Enregistrement par date dans IndexedDB ;
- Photos associées aux réalisations et géolocalisation facultative ;
- Export PDF par impression du navigateur ;
- Difficultés et solutions en nombre variable, ajoutables et supprimables ;
- Contraste typographique renforcé ;
- Photographie du vrai carton Phosphatine fournie par l'utilisateur, intégrée dans l'accueil ;
- Fenêtre « Donner mon avis » : profil, sujet, zone facultative, difficulté et suggestion. **Avant l'ajout d'un serveur, l'avis doit être partagé manuellement depuis le téléphone ou copié et envoyé par WhatsApp/e-mail. Il n'arrive pas automatiquement à l'administrateur.**

## 3. Fonctionnalités restant à développer
- Réception centralisée des avis dans Supabase, avec date, contexte du rapport, statut de traitement et contrôle antispam ;
- Tableau privé de consultation et classification des avis reçus ;
- Authentification sécurisée pour les modifications (le code `1234` n'est pas sûr sur un site statique) ;
- Synchronisation et stockage centralisé des rapports, images et archives ;
- Contrôle qualité complet avec navigateur, notamment sur mobile ;
- Git/GitHub et déploiement Cloudflare Pages.

## 4. Sécurité et confidentialité
Ne jamais mettre de clé secrète Supabase dans le HTML. Utiliser une clé publique côté client et des politiques RLS côté serveur. Éviter de collecter des données personnelles inutiles dans les avis et limiter les spams. Les données IndexedDB sont propres à chaque navigateur.

## 5. Journal des modifications
- **V1** : première version du rapport commercial ;
- **V2** : inspiration portfolio, historique journalier et verrou local ;
- **V3 — 11/11/2026** : difficultés et solutions dynamiques ; meilleure lisibilité ; image produit dans l'accueil ; formulaire de suggestions accessible sur ordinateur et mobile, avec partage manuel.

À chaque nouvelle étape, mettre à jour la section « État actuel » avec le fonctionnement véritable, et ajouter une entrée au journal des modifications sans conserver de description obsolète.
