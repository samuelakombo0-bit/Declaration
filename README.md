# Chaud au cœur

Une application React pour écrire une lettre à quelqu'un qui compte (amour, amitié, famille, merci) et l'envoyer en un lien sur WhatsApp.

## Démarrer

```sh
npm install
npm run dev
```

Pour vérifier la version de production :

```sh
npm run lint
npm run build
```

## Parcours

1. **Pour qui** : les prénoms et l'occasion.
2. **Tes mots** : jusqu'à cinq pages avec des débuts de phrases, un bouquet, une lettre et, si on le souhaite, une question.
3. **L'envoi** : papier, musique, date d'ouverture et numéros WhatsApp.

La personne brise le sceau, lit les pages, fait éclore le bouquet et ouvre la lettre. S'il y a une question, elle répond oui, « on en parle d'abord » ou non. Un oui mène au choix du moment, puis à un ticket à garder en image. Rien n'est envoyé sans son accord.

## Où modifier quoi

- `src/lib/content.js` : nom du site, occasions, débuts de phrases, papiers, lettre d'exemple.
- `src/lib/link.js` : création et lecture des liens. Les liens de la première version restent lisibles.
- `src/components/` : accueil, écriture, lecture, enveloppe, bouquet et ticket.

## Confidentialité

Les lettres (`#i…`) et les réponses (`#r…`) voyagent dans le fragment de l'URL : il n'y a ni serveur ni base de données. Toute personne qui a le lien peut lire son contenu, y compris le numéro WhatsApp de l'auteur. La date d'ouverture est une surprise, pas une protection : une personne technique peut lire la lettre avant. Le brouillon reste dans le navigateur de l'auteur.

Les numéros locaux du Congo-Brazzaville reçoivent automatiquement le préfixe `242`.
