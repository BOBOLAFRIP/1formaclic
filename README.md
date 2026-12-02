# 1Formaclic

Site vitrine d'une activité de **montage, réparation et conseil informatique** basée à Rambouillet.

**Voir le site en ligne : https://bobolafrip.github.io/1formaclic/**

![Logo 1Formaclic](assets/logo-full.png)

## Le projet

Un site de 4 pages (Accueil, Services, À propos, Contact) pensé pour présenter clairement l'offre et donner envie de prendre contact, sur ordinateur comme sur téléphone.

## Technique

- **HTML, CSS et JavaScript natifs**, sans framework ni bibliothèque : aucune dépendance, chargement rapide.
- **Responsive** : mise en page adaptée en dessous de 900 px et de 720 px, testée à 375 px (taille d'un téléphone), sans défilement horizontal.
- **Animations au défilement** :
  - apparition des blocs avec `IntersectionObserver` ;
  - montage d'un PC pièce par pièce, piloté par la position de défilement (section `position: sticky`) ;
  - phrase qui s'éclaire mot à mot, barre de progression de lecture, effet de profondeur au survol.
  - Les calculs passent par `requestAnimationFrame` pour rester fluides.
- **Accessibilité** :
  - les animations sont désactivées si le visiteur a activé « réduire les animations » (`prefers-reduced-motion`) ;
  - les éléments décoratifs sont masqués aux lecteurs d'écran (`aria-hidden`), la navigation et les formulaires sont étiquetés ;
  - le site reste lisible si JavaScript est désactivé ou en cas d'erreur.
- **Formulaire de contact** : le site est statique, donc sans serveur. Le formulaire prépare un e-mail complet (sujet et message) dans la messagerie du visiteur.
- **Hébergement** : GitHub Pages, mis à jour automatiquement à chaque envoi sur la branche `main`.

## Structure

```
index.html        Accueil
services.html     Détail des services
a-propos.html     Présentation
contact.html      Coordonnées et formulaire
css/style.css     Styles (variables CSS, mises en page responsives, animations)
assets/           Logos
```

## Lancer le site en local

Aucune installation n'est nécessaire : ouvrez `index.html` dans un navigateur.
