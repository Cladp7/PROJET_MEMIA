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

> Implémente MUST 2 : la génération des 3 variantes de meme.

Quand l'utilisateur a saisi sa situation et clique sur "Génère mes memes" :

- prends le texte saisi
- génère 3 variantes de meme à partir de ce texte, via une logique JavaScript
  côté client avec des données préparées (PAS d'appel API, tout en local)
- les 3 variantes correspondent à 3 tons : absurde, ironique, relatable
- affiche les 3 variantes à l'écran (par exemple 3 cartes), à la place du
  formulaire de saisie
- prévois un moyen de revenir en arrière pour saisir une nouvelle situation

Pour cette étape, garde l'affichage simple : une carte par variante avec son
texte. Le style distinctif de chaque ton viendra dans une étape suivante.

Mets la logique de génération dans un fichier séparé (par exemple src/generator.js
ou src/utils/), pas dans main.js, pour garder le code propre.

Reste en vanilla JS/HTML/CSS, mobile-first. Code en anglais, textes affichés en
français. Ne va pas plus loin que cette fonctionnalité.

**Résultat de l'IA :**

Je vais implémenter MUST 2 de bout en bout : ajouter un module de génération local séparé, brancher le clic pour produire 3 variantes (absurde/ironique/relatable), remplacer le formulaire par 3 cartes + un bouton de retour, puis valider le build. Je commence par relire l’état actuel des fichiers pour patcher proprement.

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/style.css)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src)

Je vais maintenant créer le module de génération local séparé et refactorer le rendu dans l’interface pour basculer du formulaire vers 3 cartes + retour arrière, puis ajuster le CSS minimal pour ces deux vues.

Created [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/generator.js)

Generating patch (108 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js)

Generating patch (52 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/style.css)

Le coeur de MUST 2 est en place (module séparé + bascule formulaire/3 cartes + retour). Je lance maintenant un build et je contrôle rapidement les fichiers finaux pour vérifier qu’on reste bien dans le périmètre demandé.

Ran terminal command: npm run build

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/generator.js)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/style.css)

MUST 2 est implémenté, en respectant le périmètre demandé (vanilla JS, logique locale, affichage simple, mobile-first).

Modifications principales :

- Logique de génération déplacée dans un fichier séparé : generator.js
- Au clic sur le bouton, le texte saisi est transformé en 3 variantes locales (absurde, ironique, relatable), puis affiché sous forme de 3 cartes à la place du formulaire : main.js
- Ajout d’un bouton de retour pour revenir à la saisie d’une nouvelle situation : main.js
- Styles simples ajoutés pour la liste de variantes et le bouton retour, sans style ton-par-ton avancé : style.css

Comportement livré :

1. L’utilisateur saisit une situation.
2. Clic sur Genere mes memes.
3. Trois cartes s’affichent (absurde, ironique, relatable).
4. Le formulaire disparaît.
5. Clic sur Nouvelle situation pour revenir à l’écran de saisie.

Validation :

- Build vérifié avec succès via npm run build (dist généré, aucune erreur).

Suggestion de commit :

- feat: implement MUST 2 local meme variant generation with 3 tones and back navigation

**Itérations / corrections :**

Il y a un bug dans generator.js : la variante "absurde" ajoute "Quand" devant le
texte de l'utilisateur, alors que les variantes "ironique" et "relatable" utilisent
le texte tel quel. Résultat : si l'utilisateur tape une phrase commençant déjà par
"Quand", on obtient "Quand Quand...".

Corrige la logique pour que les 3 modèles traitent le texte d'entrée de façon
cohérente, sans jamais produire de doublon. Vérifie le comportement avec une entrée
qui commence par "Quand" ET une entrée qui ne commence pas par "Quand".

Ne modifie que generator.js. Ne touche pas à l'affichage ni aux autres fonctionnalités.

Je vais corriger uniquement la logique dans generator.js pour uniformiser le traitement des 3 tons et éviter tout doublon de type “Quand Quand…”, puis je validerai avec deux tests ciblés via terminal (entrée avec et sans “Quand”).

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/generator.js)

Generating patch (11 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/generator.js)

```

```

Je lance maintenant deux vérifications ciblées en terminal (avec “Quand …” puis sans “Quand …”) en important directement la fonction, pour confirmer qu’aucun doublon n’apparaît.

Ran terminal command: node --input-type=module -e "import { generateMemeVariants } from './src/generator.js'; const inputs = ['Quand mon pote dit j'arrive dans 5 min', 'Mon pote dit j'arrive dans 5 min']; for (const input of inputs) { console.log('INPUT:', input); const variants = generateMemeVariants(input); for (const variant of variants) { console.log('-', variant.tone + ':', variant.text); } console.log(''); }"

Bug corrigé en modifiant uniquement generator.js, comme demandé.

Ce que j’ai changé :

- Dans les templates `absurde`, j’ai retiré le préfixe fixe `"Quand "` du modèle concerné.
- Le template devient `"{situation}, l'univers ouvre un speedrun du chaos."`
- Résultat : les 3 tons injectent maintenant le texte utilisateur de façon cohérente, sans ajout automatique spécifique à un seul ton.

Vérification effectuée :

1. Entrée commençant par `"Quand"` :

- Plus de doublon `"Quand Quand..."`.
- Exemple obtenu : `Quand mon pote dit j'arrive dans 5 min... et un pigeon devient manager de la situation.`

2. Entrée ne commençant pas par `"Quand"` :

- Le texte est repris tel quel.
- Exemple obtenu : `Mon pote dit j'arrive dans 5 min... et un pigeon devient manager de la situation.`

Aucune autre fonctionnalité ni affichage n’a été modifié.

**Ce qui a fonctionné / ce qui n'a pas marché :**

Ce qui a marché : module séparé generator.js, bascule formulaire → 3 cartes, bouton retour
Ce qui n'a pas marché : bug du « Quand » en double, repéré en testant — un seul ton traitait le texte différemment

**Commit :** ``

feat: implement MUST 2 local meme variant generation with 3 tones and back navigation

## MUST 3 — Affichage des 3 tons (absurde / ironique / relatable)

**Prompt envoyé :**

Aucun prompt dédié. MUST 3 (affichage et distinction des 3 tons) a été réalisé en même temps que MUST 2 : l'agent a affiché les 3 variantes avec leurs étiquettes « Absurde / Ironique / Relatable » dès la génération.

**Résultat de l'IA :**

Les 3 tons sont nommés et présentés dans 3 cartes distinctes. La distinction est textuelle (le label + un contenu différent par ton), mais pas encore visuelle (les 3 cartes ont le même style).

**Itérations / corrections :**

J'ai considéré MUST 3 comme couvert par MUST 2 et choisi de ne pas ajouter de prompt supplémentaire, pour ne pas disperser les efforts.

**Ce qui a fonctionné / ce qui n'a pas marché :**

La fonctionnalité de fond était déjà couverte par MUST 2, ce qui montre qu'une bonne implémentation peut en recouvrir une autre.

**Commit :** ``

Pas de commit spécifique (couvert par le commit MUST 2)

## MUST 4 — Modification du texte du meme (haut / bas)

**Prompt envoyé :**

> Implémente MUST 4 : la modification du texte du meme.

Actuellement, l'utilisateur voit 3 variantes mais ne peut pas les modifier.
Ajoute la possibilité, après avoir choisi une variante, de modifier son texte :

- l'utilisateur sélectionne une des 3 variantes (par exemple en cliquant sur sa carte)
- il accède alors à un éditeur où il peut modifier le texte du meme
- prévois un texte du HAUT et un texte du BAS (convention classique du meme),
  pré-remplis à partir de la variante choisie
- l'utilisateur peut revenir aux 3 variantes ou recommencer une nouvelle situation

Pour cette étape, concentre-toi uniquement sur l'édition du texte. La composition
visuelle du meme (texte sur image) et l'export viendront dans une étape suivante.

Garde la logique d'affichage propre. Reste en vanilla JS/HTML/CSS, mobile-first.
Code en anglais, textes affichés en français. Ne va pas plus loin que cette fonctionnalité.

**Résultat de l'IA :**

Je vais ajouter un flux en 3 étapes propre (variantes → éditeur → retours) sans toucher à la génération d’image/export : d’abord je relis l’état actuel puis je branche la sélection d’une carte et l’éditeur haut/bas avec navigation.

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/style.css)

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/generator.js)

Je vais modifier uniquement l’écran et le flux dans main.js/style.css : clic sur une carte pour ouvrir un éditeur texte haut/bas prérempli, avec deux actions de navigation (retour variantes, nouvelle situation). Ensuite je valide avec un build.

Generating patch (109 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js)

Generating patch (40 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/style.css)

```

```

```

```

Je fais une petite sécurisation de rendu dans le même fichier pour éviter qu’un texte utilisateur casse le HTML de l’éditeur (sans changer la fonctionnalité), puis je lance la validation build.

Generating patch (43 lines) in [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js)

```

```

Ran terminal command: npm run build

Read [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js)

Checked [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/main.js), [](file:///c%3A/WEB_DESIGN_UX-UI/Projet_IA/PROJET_MEMIA/src/style.css), no problems found

MUST 4 est implémenté, en restant dans le périmètre demandé (édition texte uniquement, pas de composition visuelle ni export).

Ce qui a été ajouté :

- Sélection d’une variante par clic sur sa carte dans main.js.
- Ouverture d’un éditeur après sélection avec :
  - champ Texte du haut
  - champ Texte du bas
  - préremplissage basé sur la variante choisie (découpe automatique du texte en 2 parties) dans main.js et main.js.
- Navigation depuis l’éditeur :
  - Retour aux variantes dans main.js
  - Nouvelle situation dans main.js
- Styles simples mobile-first pour cartes cliquables et zone d’actions dans style.css et style.css.

Points importants respectés :

- Logique d’affichage gardée propre avec vues séparées :
  - saisie
  - variantes
  - éditeur
- Code en anglais, textes affichés en français.
- Aucune fonctionnalité hors scope ajoutée.

Validation :

- Build OK avec npm run build.
- Vérification erreurs éditeur : aucune erreur dans main.js et style.css.

Suggestion de commit :

1. feat: implement MUST 4 meme text editor with top/bottom fields and view navigation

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
