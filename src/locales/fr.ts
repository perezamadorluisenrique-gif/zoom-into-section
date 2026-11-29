import type { Messages } from '../i18n.ts';

const fr: Messages = {
  'command.zoomHeading': 'Zoomer sur un titre…',
  'command.zoomIn': 'Zoomer sur le titre ou l’élément de liste au curseur',
  'command.zoomParent': 'Dézoomer d’un niveau',
  'command.zoomOut': 'Dézoomer vers toute la note',
  'menu.zoomIn': 'Zoomer',
  'picker.placeholder': 'Zoomer sur un titre',
  'notice.noHeadings': 'Cette note n’a aucun titre.',
  'crumb.note': 'Note',

  'setting.zoomOnBullet.name': 'Zoomer en cliquant sur une puce',
  'setting.zoomOnBullet.desc': 'Cliquez sur la puce d’un élément de liste en aperçu en direct pour zoomer dessus. Les titres et éléments de liste disposent aussi de la commande Zoomer et du menu de l’éditeur.',
  'setting.escapeZoomsOut.name': 'Échap dézoome',
  'setting.escapeZoomsOut.desc': 'Pendant le zoom, appuyer sur Échap dans l’éditeur remonte d’un niveau, puis quitte le zoom tout en haut. Laissez désactivé si vous utilisez les raccourcis Vim.',
  'setting.zoomOnLink.name': 'Ouvrir les liens vers un titre en zoomant',
  'setting.zoomOnLink.desc': 'Suivre un lien comme [[Note#Heading]] ou un lien vers un élément de liste ouvre la note zoomée sur cette section ou cet élément. Les liens vers une note entière ne sont pas concernés.',
  'setting.rememberZoom.name': 'Mémoriser le zoom dans chaque onglet',
  'setting.rememberZoom.desc': 'Revenir à une note qui était zoomée dans un onglet la zoome de nouveau, même après un redémarrage d’Obsidian. Le zoom est abandonné si son titre n’existe plus.',
};

export default fr;
