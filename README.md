# 1Formaclic

Site vitrine d'une activité de **montage, réparation et conseil informatique** basée à Rambouillet.

**Voir le site en ligne : https://bobolafrip.github.io/1formaclic/**

![Logo 1Formaclic](assets/logo-full.png)

## Le projet

Un site de 6 pages (Accueil, Services, Configurateur, Lives, À propos, Contact) pensé pour présenter clairement l'offre et donner envie de prendre contact, sur ordinateur comme sur téléphone.

## Configurateur PC

**[Essayer le configurateur](https://bobolafrip.github.io/1formaclic/configurateur.html)**

Le visiteur compose son PC pièce par pièce, parmi 259 composants actuels répartis en 8 catégories, dont une plateforme AM4 et LGA1700 en DDR4 pour les petits budgets :

- **Prix relevés chez LDLC** le 11 décembre 2026 pour 227 produits (TopAchat pour 3), avec un lien direct vers la fiche ; les 30 produits introuvables chez LDLC gardent le prix relevé sur Amazon.fr le 3 décembre 2026 (euros TTC, arrondis à l'euro). Le site étant statique, ils ne se mettent pas à jour seuls : la date du relevé est affichée sous le configurateur.
- **Compatibilité vérifiée en direct** : socket processeur / carte mère, longueur de la carte graphique, hauteur du ventirad et taille du radiateur par rapport au boîtier, processeur sans partie graphique, processeur vendu sans ventirad.
- **Consommation estimée** et jauge de charge de l'alimentation, avec une alerte si la marge est trop faible.
- **Fenêtre de choix** (élément `<dialog>`) avec recherche, filtre par marque, tri par prix, et option pour masquer les pièces incompatibles avec le reste de la configuration.
- **Photo de chaque produit** (`assets/produits/`, 300 px, environ 12 Ko chacune, 259 photos (tous les produits), venant d'Amazon.fr, de LDLC et de Materiel.net ; les produits sans photo sont listés dans `NO_PHOTO` du configurateur), avec une illustration SVG dessinée par le script en secours si la photo manque.
- **Lien par revendeur avec son prix** : le prix relevé s'affiche dans le lien Amazon ou PcComponentes, et le moins cher est mis en avant quand les deux sont connus.
- **Lien partageable** : la configuration est enregistrée dans l'adresse de la page (`#cpu=…&gpu=…`), via `history.replaceState`.
- **Configurations prêtes** (bureautique, jeu, création), **demande de devis** par e-mail, et liens de recherche Amazon et PcComponentes pour chaque produit.

Les règles de compatibilité sont regroupées dans une seule fonction : chaque problème indique les catégories concernées. La même fonction sert au récapitulatif et à repérer, dans la fenêtre de choix, les produits incompatibles avec la configuration en cours.

## Lives TikTok

**[Voir la page Lives](https://bobolafrip.github.io/1formaclic/lives.html)**

- **Statut en direct** : la page calcule à l'heure de Paris (`Intl.DateTimeFormat`, quel que soit le fuseau du visiteur) si un live est en cours ou dans combien de temps commence le prochain, et se met à jour chaque minute.
- **Configs des lives** : chaque PC présenté en live est décrit par les identifiants du catalogue. La page calcule le total et crée le lien qui l'ouvre dans le configurateur.
- **« Faire noter ma config en live »** : depuis le configurateur, le visiteur envoie sa config par e-mail pour qu'elle soit commentée en direct.
- **QR code** vers le site, généré par la bibliothèque `qrcode-generator`, pour l'afficher pendant les lives.
- Tous les réglages (pseudo, créneaux, configs) tiennent dans un seul objet `LIVE` en haut du script.
- Le catalogue des composants est dans un fichier commun, `js/catalogue.js`, partagé par le configurateur et la page Lives.

## Instagram

**Lien à mettre dans la bio : https://bobolafrip.github.io/1formaclic/insta.html**

- **Page d'entrée `insta.html`** : un seul fichier, styles intégrés, aucun chargement bloquant, pour s'afficher tout de suite dans le navigateur d'Instagram. Gros boutons vers le configurateur, le devis, l'appel, les lives et les services.
- **Aperçu de partage** : chaque page a ses balises Open Graph et l'image `assets/partage.jpg` (1200 × 630), affichée quand le lien est envoyé en message ou en story.
- **Chargement** : la fenêtre de choix tient compte de la barre du navigateur mobile (`100dvh`).

## Réalisations, avis, tarifs, audience

Tout se remplit dans un seul fichier, `js/vitrine.js` (exemples en commentaire). Une liste vide ou un tarif à `null` garde la section cachée : rien d'inventé ne s'affiche.

- **Réalisations** (accueil) : photos dans `assets/realisations/`, avec lien facultatif vers la config et vers le post Instagram.
- **Avis** (accueil) : nom, texte, service, date et note facultative.
- **Tarifs** (Services) : « à partir de » sous chaque service, et tableau détaillé.
- **Mesure d'audience** : Cloudflare Web Analytics, gratuit et sans cookie. Il suffit de coller le jeton.

## Technique

- **HTML, CSS et JavaScript natifs**, sans framework : une seule petite bibliothèque, pour le QR code de la page Lives. Chargement rapide.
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
insta.html          Page d'entrée pour le lien en bio Instagram
index.html          Accueil
services.html       Détail des services
configurateur.html  Configurateur PC (règles de compatibilité, interface)
lives.html          Lives TikTok (planning, statut en direct, configs des lives)
a-propos.html       Présentation
contact.html        Coordonnées et formulaire
js/catalogue.js     Catalogue des composants, partagé par le configurateur et les lives
css/style.css       Styles (variables CSS, mises en page responsives, animations)
assets/             Logos et photos des produits (assets/produits/)
```

## Lancer le site en local

Aucune installation n'est nécessaire : ouvrez `index.html` dans un navigateur.
