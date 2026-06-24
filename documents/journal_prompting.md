# Journal de prompting — memIA

> Document de suivi des échanges avec l'IA (agent Copilot « memIA Builder »).
> Pour chaque fonctionnalité : le prompt clé, le résultat, les itérations,
> et ce qui a fonctionné ou non.

---

## Prologue

**Prompt envoyé :**

# Agent : memIA Builder

## Contexte

memIA est une application web qui génère des memes drôles et postables en quelques
secondes. L'utilisateur décrit une situation en une phrase, l'IA propose 3 variantes
(tons différents), l'humain choisit, ajuste et exporte en image.
Public : 15-25 ans, quasi exclusivement sur mobile.

## Principe directeur (non négociable)

"L'IA propose, l'humain décide." Avant le choix de l'utilisateur, l'IA propose
3 variantes. Après le choix, l'interface devient un simple éditeur : on ajuste,
on exporte. L'interface doit refléter cette frontière.

## Stack technique (livrable MVP)

- Build : Vite.js en mode "vanilla" (JavaScript, PAS de framework)
- Structure imposée : index.html, main.js, dossier src/
- Style : CSS, ou Tailwind CSS si pertinent (mobile-first dans tous les cas)
- Génération des 3 variantes : logique JavaScript côté client avec des données
  préparées (mock). PAS d'appel API externe, PAS de backend, PAS de base de données
  pour le MVP.
- Composition / export de l'image meme : HTML Canvas (texte superposé sur un fond),
  export en PNG via le canvas.

## Critère de réussite OBLIGATOIRE

La commande `vite build` doit générer un dossier dist/ contenant des fichiers
minifiés. On vérifie ce point dès que l'environnement est en place, avant de
développer les fonctionnalités.

## Méthode de travail (IMPÉRATIF)

- Implémente UNE seule fonctionnalité à la fois.
- Respecte l'ordre MoSCoW : tous les MUST d'abord, puis SHOULD, puis COULD.
- Ne commence jamais une fonctionnalité SHOULD tant qu'un MUST n'est pas terminé.
- Après chaque fonctionnalité testée, propose un message de commit clair et court.
- Explique tes choix en français ; écris le code (noms, commentaires) en anglais.
- Vérifie avec moi avant de supprimer ou réécrire du code existant.
- Reste simple : pas de dépendance superflue, pas de sur-ingénierie.

## Ordre des fonctionnalités MUST

1. Champ de saisie texte libre (point d'entrée unique)
2. Génération de 3 variantes à partir de la saisie (données mockées)
3. Affichage des 3 tons : absurde / ironique / relatable
4. Modification du texte du meme (haut / bas) sur la variante choisie
5. Export / téléchargement en PNG (via Canvas)
6. Responsive mobile-first

## Conventions de code

- Code source organisé dans src/ (par exemple src/components/, src/utils/)
- main.js comme point d'entrée, importé depuis index.html
- Approche mobile-first (styles de base d'abord, puis breakpoints plus larges)
- Pas de logique métier mélangée à l'affichage : extraire la logique dans src/utils/
- Noms de fonctions et variables explicites, en anglais

## Hors scope (ne jamais coder)

- Pas de framework (React, Vue, etc.) — Vite vanilla uniquement
- Pas d'API externe, pas de backend, pas de base de données
- Pas de réseau social, messagerie, feed infini
- Pas de meme vidéo / GIF
- Pas de monétisation

**Résultat de l'IA :**

Parfait ! J'ai les informations nécessaires pour créer votre agent spécialisé. Laissez-moi d'abord consulter le guide d'agent-customization et le template agents.md :
Read skill [agent-customization](file:///c%3A/Users/dupon/AppData/Local/Programs/Microsoft%20VS%20Code/fcf604774b/resources/app/extensions/copilot/assets/prompts/skills/agent-customization/SKILL.md?vscodeLinkType%3Dskill)
Fetched [resource](file:///c:/Users/dupon/AppData/Local/Programs/Microsoft VS Code/fcf604774b/resources/app/extensions/copilot/assets/prompts/skills/agent-customization/references/agents.md)
Parfait ! J'ai une compréhension complète de votre projet. Je vais créer un agent spécialisé pour memIA Builder. Cet agent sera dédié au développement frontend vanilla JavaScript/Vite, avec une méthodologie stricte et les contraintes du projet.
Created [](file:///c%3A/Users/dupon/AppData/Roaming/Code/User/prompts/memIA-builder.agent.md)

✅ **Agent "memIA Builder" créé avec succès !**
L'agent est sauvegardé à : memIA-builder.agent.m

## Ce que fait cet agent

- **Spécialité** : Développement frontend pour memIA (générateur de memes vanilla Vite)
- **Méthodologie** : Une fonctionnalité à la fois, stricte ordre MoSCoW, pas de frameworks
- **Langues** : Explications en français, code en anglais
- **Outils activés** : `read`, `edit`, `search`, `execute` (lecture, édition, recherche, terminal)
- **Contraintes** : Vanilla JavaScript, mobile-first, pas d'API, pas de dépendances superflues, demander avant suppression de code

## Exemples de prompts à essayer avec cet agent

1. **"Set up the Vite project structure for memIA"** → L'agent créera index.html, main.js, src/
2. **"Implémente le champ d'entrée texte — MUST 1"** → Crée le premier composant, mobile-first
3. **"Ajoute la génération des 3 variantes (abs­urde, ironique, relatable)"** → Mock data + logique JavaScript

4. **"Build and verify dist/ is generated"** → Vérifie que `vite build` fonctionne

5. **"Ajoute l'éditeur de texte du meme après le choix"** → Interface simple pour ajuster haut/bas

## Prochaines étapes possibles

- **`.instructions.md`** : Pour documenter des conventions de code spécifiques au projet (ex : structure des fichiers React-like en vanilla)
- **Skill "memIA-templates"** : Pour réutiliser des patterns (générateur de variants, export Canvas) dans d'autres projets
- **Hook** : Pour auto-formatter ou valider la build après chaque commit (optionnel)

**Prêt à démarrer le projet memIA ? Vous pouvez maintenant utiliser l'agent "memIA Builder" — il vous guidera étape par étape selon l'ordre MUST.**

## MUST 1 — Champ de saisie texte libre

**Prompt envoyé :**

> Implémente MUST 1 : le champ de saisie texte de memIA.

Nettoie d'abord le contenu de démo de Vite (counter.js, les logos, le HTML
et le CSS de démo) pour repartir d'une base propre.

Puis crée l'écran d'accueil de memIA :

- un titre "memIA" avec un court sous-titre
- un champ de saisie texte (textarea) où l'utilisateur décrit une situation
  en langage naturel, avec un placeholder d'exemple
- un bouton "Générer mes memes"
- pour l'instant, au clic sur le bouton, affiche simplement dans la console
  le texte saisi (la génération viendra à l'étape suivante)

Reste en vanilla JS, HTML et CSS. Mobile-first. Code en anglais, explications
en français. Ne va pas plus loin que cette fonctionnalité.

**Résultat de l'IA :**

Je vais implémenter exactement le MUST 1 demandé : d’abord inspecter les fichiers Vite actuels pour retirer la démo, puis créer un écran d’accueil mobile-first avec textarea + bouton et un log console au clic, sans aller plus loin. Je commence par lire index.html, main.js, style.css et counter.js.

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/assets)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/index.html)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/counter.js)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/style.css)

J’ai confirmé que le projet contient encore toute la démo Vite (logos, counter, HTML/CSS de starter). Je vais maintenant remplacer l’UI par l’écran d’accueil memIA, puis supprimer les fichiers de démo devenus inutiles.

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/public)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src)

Generating patch (15 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/index.html)

Generating patch (89 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js)

Generating patch (419 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/style.css)

Je viens d’appliquer les trois changements principaux (HTML, JS, CSS) pour MUST 1. Je vais maintenant supprimer les fichiers de démo inutiles puis lancer un build rapide pour valider que tout compile.

Generating patch (3 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/counter.js)

Generating patch (3 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/assets/javascript.svg)

Generating patch (3 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/assets/vite.svg)

Generating patch (3 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/assets/hero.png)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/assets)

Ran terminal command: Remove-Item -LiteralPath "src/assets/hero.png" -Force

Ran terminal command: npm run build

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/assets)

L’implémentation est terminée et le build passe. Je vérifie les contenus finaux avec les numéros de ligne pour te faire un récapitulatif précis des changements.

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/index.html)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/style.css)

Read memory

Created memory file [](file:///c%3A/Users/dupon/AppData/Roaming/Code/User/workspaceStorage/7aa4c005051e086fea628e76a8fcfa10/GitHub.copilot-chat/memory-tool/memories/repo/memia-notes.md)

MUST 1 est implémenté, en restant strictement dans le périmètre demandé.

- Écran d’accueil memIA créé avec titre, sous-titre, textarea et bouton dans main.js.
- Au clic sur le bouton, le texte saisi est affiché dans la console via un simple console.log dans main.js.
- Style mobile-first propre (base Vite démo retirée) dans style.css.
- Titre de page mis à jour en memIA dans index.html.
- Les éléments de démo inutiles ont été nettoyés (scripts/assets de starter retirés).

Vérification faite :

- Build OK avec npm run build.
- Résultat : génération dist réussie sans erreur.

Suggestion de commit :

- feat: implement MUST 1 home input screen and remove Vite demo scaffolding

**Itérations / corrections :**

Petite correction sur MUST 1 : l'interface visible par l'utilisateur doit être
en français, car memIA s'adresse à un public francophone.

Traduis en français tous les textes affichés à l'écran : le sous-titre, le label
du champ, le placeholder d'exemple, et le texte du bouton. Garde un ton décontracté
adapté aux 15-25 ans.

IMPORTANT : ne change que les chaînes de texte affichées. Le code (noms de variables,
commentaires) reste en anglais. Ne modifie aucune autre fonctionnalité.

Je vais faire une modification ciblée uniquement dans les chaînes visibles de l’interface MUST 1, sans toucher à la logique ni aux noms de variables. Je vérifie d’abord le fichier pour patcher précisément.

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js)

Generating patch (27 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js)

La traduction ciblée est faite uniquement sur les textes affichés. Je fais une vérification rapide du fichier pour confirmer qu’aucune logique n’a changé.

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js)

C’est corrigé en respectant ta contrainte stricte : uniquement les chaînes visibles ont été traduites en français, sans toucher à la logique ni aux noms de variables dans main.js.

Textes modifiés :

- Sous-titre
- Label du champ
- Placeholder d’exemple
- Texte du bouton

Aucune autre fonctionnalité n’a été modifiée.

**Ce qui a fonctionné / ce qui n'a pas marché :**

Ce qui a fonctionné :

L'agent a bien respecté le périmètre demandé : il s'est arrêté à MUST 1 sans déborder sur la génération des memes, comme demandé dans les instructions.
Il a nettoyé tout seul la démo de Vite (counter, logos, CSS de starter) avant de construire, sans que j'aie à le lui demander en détail.
Il a lancé un npm run build de lui-même pour vérifier que tout compilait — bonne initiative.
Le résultat visuel était directement propre et utilisable (carte centrée, champ, bouton).

Ce qui n'a pas fonctionné / ce que j'ai dû corriger :

L'interface était générée en anglais alors que memIA s'adresse à un public francophone. J'ai dû relancer un prompt pour traduire les textes visibles, en précisant bien que seul le texte affiché devait changer (pas le code).
Même après traduction, les accents manquaient (« Genere », « idees » au lieu de « Génère », « idées »). À corriger plus tard.

**Commit :** `_(message de commit)_`

Initial commit: Vite vanilla project setup

feat: implement MUST 1 home input screen and remove Vite demo scaffolding

## MUST 2 — Génération de 3 variantes (données préparées)

**Prompt envoyé :**

>

**Résultat de l'IA :**

**Itérations / corrections :**

**Ce qui a fonctionné / ce qui n'a pas marché :**

**Commit :** ``

---

## MUST 3 — Affichage des 3 tons (absurde / ironique / relatable)

**Prompt envoyé :**

>

**Résultat de l'IA :**

**Itérations / corrections :**

**Ce qui a fonctionné / ce qui n'a pas marché :**

**Commit :** ``

---

## MUST 4 — Modification du texte du meme (haut / bas)

**Prompt envoyé :**

>

**Résultat de l'IA :**

**Itérations / corrections :**

**Ce qui a fonctionné / ce qui n'a pas marché :**

**Commit :** ``

---

## MUST 5 — Export / téléchargement en PNG (Canvas)

**Prompt envoyé :**

>

**Résultat de l'IA :**

**Itérations / corrections :**

**Ce qui a fonctionné / ce qui n'a pas marché :**

**Commit :** ``

---

## MUST 6 — Responsive mobile-first

**Prompt envoyé :**

>

**Résultat de l'IA :**

**Itérations / corrections :**

**Ce qui a fonctionné / ce qui n'a pas marché :**

**Commit :** ``

---

## Bilan général

_(quelques lignes : ce que l'IA a bien géré, ses limites, comment tu as gardé
le contrôle en tant qu'autrice du projet — utile pour l'oral)_
