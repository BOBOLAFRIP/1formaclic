# 1Formaclic

Site vitrine d'une activité de **montage, réparation et conseil informatique** basée à Rambouillet.

**Voir le site en ligne : https://bobolafrip.github.io/1formaclic/**

![Logo 1Formaclic](assets/logo-full.png)

## Le projet

Un site de 5 pages (Accueil, Services, Configurateur, À propos, Contact) pensé pour présenter clairement l'offre et donner envie de prendre contact, sur ordinateur comme sur téléphone.

## Configurateur PC

**[Essayer le configurateur](https://bobolafrip.github.io/1formaclic/configurateur.html)**

Le visiteur compose son PC pièce par pièce, parmi 111 composants actuels répartis en 8 catégories :

- **Prix relevés sur Amazon.fr** le 3 décembre 2026 (euros TTC, arrondis à l'euro). Le site étant statique, ils ne se mettent pas à jour seuls : la date du relevé est affichée sous le configurateur.
- **Compatibilité vérifiée en direct** : socket processeur / carte mère, longueur de la carte graphique, hauteur du ventirad et taille du radiateur par rapport au boîtier, processeur sans partie graphique, processeur vendu sans ventirad.
- **Consommation estimée** et jauge de charge de l'alimentation, avec une alerte si la marge est trop faible.
- **Fenêtre de choix** (élément `<dialog>`) avec recherche, filtre par marque, tri par prix, et option pour masquer les pièces incompatibles avec le reste de la configuration.
- **Photo de chaque produit** (`assets/produits/`, 300 px, environ 12 Ko chacune, 110 photos), avec une illustration SVG dessinée par le script en secours si la photo manque.
- **Lien par revendeur avec son prix** : le prix relevé s'affiche dans le lien Amazon ou PcComponentes, et le moins cher est mis en avant quand les deux sont connus.
- **Lien partageable** : la configuration est enregistrée dans l'adresse de la page (`#cpu=…&gpu=…`), via `history.replaceState`.
- **Configurations prêtes** (bureautique, jeu, création), **demande de devis** par e-mail, et liens de recherche Amazon et PcComponentes pour chaque produit.

Les règles de compatibilité sont regroupées dans une seule fonction : chaque problème indique les catégories concernées. La même fonction sert au récapitulatif et à repérer, dans la fenêtre de choix, les produits incompatibles avec la configuration en cours.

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
configurateur.html  Configurateur PC (catalogue, règles de compatibilité, interface)
a-propos.html     Présentation
contact.html      Coordonnées et formulaire
css/style.css     Styles (variables CSS, mises en page responsives, animations)
assets/           Logos et photos des produits (assets/produits/)
```

## Lancer le site en local

Aucune installation n'est nécessaire : ouvrez `index.html` dans un navigateur.
