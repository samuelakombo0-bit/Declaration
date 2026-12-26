// Tous les textes et réglages modifiables de la plateforme.

export const BRAND = 'Chaud au cœur'

export const THEMES = [
  { name: 'Cerise', ground: '#b3202f', on: '#fff3e6', env: '#f7e6d3', envDark: '#e6cbb0', envInk: '#5c0f1c', seal: '#6b1020', accent: '#b3202f' },
  { name: 'Rose poudré', ground: '#f3cfcb', on: '#4a1019', env: '#b3202f', envDark: '#8f1724', envInk: '#fff3e6', seal: '#5c0f1c', accent: '#a51c2b' },
  { name: 'Bordeaux', ground: '#4a1019', on: '#fbe9dc', env: '#f0bdb9', envDark: '#dc9c99', envInk: '#4a1019', seal: '#b3202f', accent: '#8f1724' },
  { name: 'Soleil', ground: '#f2b632', on: '#3c2205', env: '#fff3dc', envDark: '#f0d5a0', envInk: '#6b2a0c', seal: '#b83d17', accent: '#a03610' },
  { name: 'Jardin', ground: '#24503f', on: '#f6f1de', env: '#f3dfc4', envDark: '#dcc19c', envInk: '#1b3d30', seal: '#b5402f', accent: '#24503f' },
  { name: 'Encre bleue', ground: '#1f3f77', on: '#f3f0e6', env: '#dbe5f4', envDark: '#b5c7e2', envInk: '#1a3463', seal: '#b3202f', accent: '#1f3f77' },
]

// Correspondance entre les anciens thèmes et les nouveaux papiers.
export const LEGACY_THEMES = [2, 1, 3, 5, 4]

export const MUSIC = [
  { value: 0, name: 'Sans musique' },
  { value: 1, name: 'Douce' },
  { value: 2, name: 'Rêveuse' },
  { value: 3, name: 'Légère' },
]

export const OCCASIONS = {
  amour: {
    name: 'Une déclaration',
    invite: 'Tu penses à quelqu’un, et cette personne ne le sait pas encore.',
    theme: 0,
    music: 1,
    ask: true,
    question: 'Est-ce que tu voudrais sortir avec moi ?',
    pages: [
      { title: 'La première fois', hint: 'Raconte le moment où cette personne a attiré ton attention.', starters: ['La première fois qu’on s’est croisés, ', 'Je me souviens exactement du jour où '] },
      { title: 'Ce que j’ai remarqué', hint: 'Un détail que peu de gens voient chez cette personne.', starters: ['Tu ne le sais peut-être pas, mais quand tu ', 'J’aime la façon dont tu '] },
      { title: 'Ce souvenir', hint: 'Un moment précis à vous deux, même tout petit.', starters: ['Je repense souvent à la fois où ', 'On a tellement ri quand '] },
      { title: 'Ce que tu changes', hint: 'Ce qui est différent quand cette personne est là.', starters: ['Quand tu es là, ', 'Mes journées sont plus belles depuis que '] },
      { title: 'Ce que je voulais te dire', hint: 'Dis-le simplement, avec tes mots.', starters: ['Alors voilà : ', 'J’ai mis du temps à oser, mais '] },
    ],
  },
  couple: {
    name: 'Pour mon amour',
    invite: 'Vous êtes ensemble, et ça fait longtemps que tu ne l’as pas écrit.',
    theme: 2,
    music: 1,
    ask: true,
    question: 'Tu passes la Saint-Valentin avec moi ?',
    pages: [
      { title: 'Nos débuts', hint: 'Où tout a commencé.', starters: ['Au tout début, je ne savais pas que ', 'Notre premier rendez-vous, '] },
      { title: 'Notre plus beau jour', hint: 'Un jour que tu revivrais demain.', starters: ['Si je pouvais revivre une journée, ce serait ', 'Je garde précieusement le jour où '] },
      { title: 'Ce que tu fais sans y penser', hint: 'Une habitude qui te fait fondre.', starters: ['J’adore quand tu ', 'Tu ne t’en rends pas compte, mais '] },
      { title: 'Quand c’était difficile', hint: 'Un moment où son soutien a compté.', starters: ['Tu étais là quand ', 'Je n’ai pas oublié que '] },
      { title: 'Et maintenant', hint: 'Ce que tu veux vivre avec cette personne.', starters: ['J’ai envie qu’on ', 'Dans dix ans, je nous vois '] },
    ],
  },
  amitie: {
    name: 'Pour l’amitié',
    invite: 'Cette personne a toujours été là. Lui as-tu déjà dit merci ?',
    theme: 3,
    music: 3,
    ask: false,
    question: 'On se prend un moment, toi et moi ?',
    pages: [
      { title: 'Comment ça a commencé', hint: 'Votre rencontre, même si elle était bizarre.', starters: ['Au début, je pensais que tu ', 'Qui aurait cru que '] },
      { title: 'Notre fou rire', hint: 'Celui que vous seuls pouvez comprendre.', starters: ['Je rigole encore en pensant à ', 'Personne ne comprendra jamais '] },
      { title: 'Tu étais là', hint: 'Une fois où cette amitié t’a fait tenir.', starters: ['Je n’ai jamais oublié que tu ', 'Ce jour-là, tu aurais pu partir, mais '] },
      { title: 'Ce que j’admire', hint: 'Une qualité que tu ne lui dis jamais.', starters: ['Ce que j’admire chez toi, c’est ', 'J’aimerais avoir ta façon de '] },
      { title: 'Pour la suite', hint: 'Un projet, un rêve, une promesse.', starters: ['Promets-moi qu’on ', 'J’ai hâte qu’on '] },
    ],
  },
  famille: {
    name: 'Pour ma famille',
    invite: 'Maman, papa, une sœur, un frère, une tante : ceux qu’on oublie de remercier.',
    theme: 4,
    music: 2,
    ask: false,
    question: 'On se retrouve bientôt ?',
    pages: [
      { title: 'Un souvenir d’enfance', hint: 'Une odeur, une chanson, un repas.', starters: ['Dans mon enfance, ', 'Je sens encore l’odeur de '] },
      { title: 'Ce que tu m’as appris', hint: 'Une leçon qui te sert encore.', starters: ['Grâce à toi, je sais ', 'Tu m’as appris que '] },
      { title: 'Ce que j’ai compris plus tard', hint: 'Un effort que tu n’avais pas vu à l’époque.', starters: ['Aujourd’hui, je comprends que ', 'Je ne voyais pas à quel point tu '] },
      { title: 'Ce qui me manque', hint: 'Si vous êtes loin l’un de l’autre.', starters: ['Ce qui me manque le plus, c’est ', 'J’aimerais t’entendre encore '] },
      { title: 'Merci', hint: 'Tout simplement.', starters: ['Merci pour ', 'Je ne te le dis pas assez, mais '] },
    ],
  },
  merci: {
    name: 'Un grand merci',
    invite: 'Quelqu’un a été là pour toi, et un simple « merci » ne suffisait pas.',
    theme: 5,
    music: 3,
    ask: false,
    question: 'Je peux t’inviter pour te remercier ?',
    pages: [
      { title: 'Ce que tu as fait', hint: 'Donne des détails, c’est ce qui touche.', starters: ['Tu te souviens quand tu ', 'Ce jour-là, tu as '] },
      { title: 'Où j’en étais', hint: 'Ce que tu vivais à ce moment.', starters: ['À ce moment-là, je ', 'Tu ne le savais pas, mais '] },
      { title: 'Ce que ça a changé', hint: 'La suite, grâce à cette personne.', starters: ['Depuis, ', 'Grâce à toi, j’ai pu '] },
      { title: 'Ce que ça dit de toi', hint: 'La qualité derrière son geste.', starters: ['Il faut être quelqu’un de rare pour ', 'Tout le monde n’aurait pas '] },
      { title: 'Merci', hint: 'Et ce que tu lui souhaites.', starters: ['Merci d’avoir ', 'Je te souhaite '] },
    ],
  },
}

export const FLOWER_IDEAS = ['Ton rire', 'Ta patience', 'Ta façon d’écouter', 'Ton courage', 'Ta voix', 'Ta gentillesse', 'Tes blagues nulles', 'Ta sincérité']

export const PLAN_STEPS = [
  { key: 'l', answer: 'lieu', label: 'Lieu', title: 'Où ?', question: 'Où veux-tu qu’on se voie ?', options: ['Au restaurant', 'À la plage', 'Dans un parc', 'Dans un maquis', 'Au cinéma', 'Chez moi', 'À l’école', 'À l’église'] },
  { key: 'j', answer: 'jour', label: 'Jour', title: 'Quel jour ?', question: 'Quel jour t’arrange ?', options: ['Le 14 février', 'Mercredi', 'Vendredi', 'Samedi', 'Dimanche'] },
  { key: 'h', answer: 'heure', label: 'Heure', title: 'Quel moment ?', question: 'À quel moment ?', options: ['Matin (10h)', 'Après-midi (16h)', 'Soirée (20h)'] },
  { key: 'a', answer: 'ambiance', label: 'Ambiance', title: 'Quelle ambiance ?', question: 'Tu as envie de quoi ?', options: ['Un repas ensemble', 'Une petite promenade', 'Quelque chose de romantique', 'Beaucoup de rires'] },
]

export const DEFAULT_PLAN = {
  l: ['Au restaurant', 'À la plage', 'Dans un parc'],
  j: ['Vendredi', 'Samedi', 'Dimanche'],
  h: ['Après-midi (16h)', 'Soirée (20h)'],
  a: ['Un repas ensemble', 'Une petite promenade', 'Beaucoup de rires'],
}

export const REACTIONS = [
  'Ça m’a fait chaud au cœur.',
  'Tu m’as fait sourire.',
  'J’en ai les larmes aux yeux.',
  'J’avais besoin de lire ça aujourd’hui.',
]

export const DEMO = {
  o: 'amitie',
  c: 'Grâce',
  p: 'toi',
  w: '',
  t: 0,
  mu: 1,
  d: '',
  q: 'On se prend un moment, toi et moi ?',
  pages: [
    'Au début, je pensais que tu ne parlais à personne. En fait, tu attendais juste que quelqu’un te pose la bonne question.',
    'Je rigole encore en pensant au jour où on a attendu le bus une heure… du mauvais côté de la route.',
    '',
    'Ce que j’admire chez toi, c’est que tu te souviens de ce que les gens te confient.',
    '',
  ],
  f: ['Ton rire', 'Ta façon d’écouter', 'Tes blagues nulles'],
  k: 'On ne se dit pas souvent ces choses-là, alors je te l’écris : ma vie est plus douce depuis que tu en fais partie.\n\nMerci d’être toi.',
  s: 'Grâce',
  plan: DEFAULT_PLAN,
}
