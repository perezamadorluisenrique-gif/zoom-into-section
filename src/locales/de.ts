import type { Messages } from '../i18n.ts';

const de: Messages = {
  'command.zoomHeading': 'In eine Überschrift hineinzoomen …',
  'command.zoomIn': 'In die Überschrift oder den Listeneintrag am Cursor hineinzoomen',
  'command.zoomParent': 'Eine Ebene herauszoomen',
  'command.zoomOut': 'Zur ganzen Notiz herauszoomen',
  'menu.zoomIn': 'Hineinzoomen',
  'picker.placeholder': 'In eine Überschrift hineinzoomen',
  'notice.noHeadings': 'Diese Notiz hat keine Überschriften.',
  'crumb.note': 'Notiz',

  'setting.zoomOnBullet.name': 'Beim Klick auf einen Aufzählungspunkt hineinzoomen',
  'setting.zoomOnBullet.desc': 'Klicke in der Live-Vorschau auf den Aufzählungspunkt eines Listeneintrags, um hineinzuzoomen. Überschriften und Listeneinträge haben außerdem den Befehl „Hineinzoomen“ und das Editor-Menü.',
  'setting.escapeZoomsOut.name': 'Escape zoomt heraus',
  'setting.escapeZoomsOut.desc': 'Beim Zoomen geht Escape im Editor eine Ebene nach oben und auf der obersten Ebene aus dem Zoom heraus. Lass es aus, wenn du Vim-Tastenkürzel nutzt.',
  'setting.zoomOnLink.name': 'Links zu einer Überschrift hineingezoomt öffnen',
  'setting.zoomOnLink.desc': 'Wenn du einem Link wie [[Note#Heading]] oder einem Link zu einem Listeneintrag folgst, öffnet sich die Notiz auf diesen Abschnitt oder Eintrag gezoomt. Links auf eine ganze Notiz sind nicht betroffen.',
  'setting.rememberZoom.name': 'Zoom in jedem Tab merken',
  'setting.rememberZoom.desc': 'Kehrst du zu einer Notiz zurück, die in einem Tab gezoomt war, wird sie erneut gezoomt – auch nach einem Neustart von Obsidian. Der Zoom entfällt, wenn seine Überschrift nicht mehr existiert.',
};

export default de;
