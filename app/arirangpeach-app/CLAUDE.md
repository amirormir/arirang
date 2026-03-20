# Context — BTS ARIRANG Tierlist

## Projet

Site vitrine React — une single-page app belle et minimaliste pour classer et noter les 14 titres de l'album **ARIRANG** de BTS (sorti le 20 mars 2026).

Le site doit dégager une vibe **Dribbble / Awwwards** : épuré, animations fluides, typographie soignée, pas de surcharge.

## Fonctionnalités

### 1. Tierlist (onglet principal)

- 6 tiers : **S · A · B · C · D · F**
- Les 14 morceaux démarrent dans une zone "Non classés" en bas
- L'utilisateur drag & drop chaque morceau dans le tier de son choix
- Animations smooth au drop et au réarrangement
- Possibilité de reset la tierlist

### 2. Notes (second onglet)

- Liste des 14 morceaux avec pour chacun un système de notation (ex : étoiles sur 10, ou slider)
- Calcul automatique d'une note moyenne de l'album
- Animations au changement de note

## Tracklist ARIRANG (14 titres)

| #   | Titre                    |
| --- | ------------------------ |
| 1   | Body to Body             |
| 2   | Hooligan                 |
| 3   | Aliens                   |
| 4   | FYA                      |
| 5   | 2.0                      |
| 6   | No. 29                   |
| 7   | SWIM                     |
| 8   | Merry Go Round           |
| 9   | NORMAL                   |
| 10  | Like Animals             |
| 11  | they don't know 'bout us |
| 12  | One More Night           |
| 13  | Please                   |
| 14  | Into the Sun             |

## Direction Artistique

- **Thème** : Arirang — mélange tradition coréenne et modernité, eau/océan (référence au single SWIM), tons profonds
- **Palette** : noir, blanc cassé, rouge/vermillon (couleurs du visuel officiel de l'album), touches de bleu océan
- **Typographie** : Sans-serif moderne (ex : Inter, Satoshi, ou General Sans) + éventuellement un accent serif/brush pour les titres
- **Animations** : Framer Motion — transitions douces, micro-interactions au hover, parallax subtil
- **Layout** : Beaucoup d'espace blanc, grille aérée, navigation simple (deux onglets)

## Stack Technique

- **React** (JSX, single-file artifact)
- **Tailwind CSS** (utility classes)
- **Drag & Drop** : implémentation custom avec les événements HTML5 drag/pointer events
- **State** : `useState` / `useReducer` pour gérer tiers et notes
- **Animations** : CSS transitions + keyframes (pas de lib externe requise dans l'artifact)

## Contraintes

- Single-file `.jsx` (artifact React)
- Pas de localStorage (state en mémoire uniquement)
- Responsive (mobile-first)
- Accessible (labels, rôles ARIA sur les zones de drop)
- Pas d'appels API externes

## Inspiration

- Dribbble : tierlist UI, music rating apps, glassmorphism cards
- Esthétique album : le visuel noir/rouge/blanc d'ARIRANG, l'imagerie eau/vagues du single SWIM
