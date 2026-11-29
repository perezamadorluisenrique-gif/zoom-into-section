import type { Messages } from '../i18n.ts';

const es: Messages = {
  'command.zoomHeading': 'Acercar a un encabezado…',
  'command.zoomIn': 'Acercar al encabezado o elemento de lista del cursor',
  'command.zoomParent': 'Alejar un nivel',
  'command.zoomOut': 'Alejar a la nota completa',
  'menu.zoomIn': 'Acercar',
  'picker.placeholder': 'Acercar a un encabezado',
  'notice.noHeadings': 'Esta nota no tiene encabezados.',
  'crumb.note': 'Nota',

  'setting.zoomOnBullet.name': 'Acercar al hacer clic en una viñeta',
  'setting.zoomOnBullet.desc': 'Haz clic en la viñeta de un elemento de lista en la vista previa en vivo para acercarte a él. Los encabezados y elementos de lista también tienen el comando Acercar y el menú del editor.',
  'setting.escapeZoomsOut.name': 'Escape aleja',
  'setting.escapeZoomsOut.desc': 'Con el zoom activo, pulsar Escape en el editor sube un nivel y, en el nivel superior, sale del zoom. Déjalo desactivado si usas atajos de Vim.',
  'setting.zoomOnLink.name': 'Abrir los enlaces a un encabezado con zoom',
  'setting.zoomOnLink.desc': 'Al seguir un enlace como [[Note#Heading]] o un enlace a un elemento de lista, la nota se abre acercada a esa sección o elemento. Los enlaces a una nota completa no se ven afectados.',
  'setting.rememberZoom.name': 'Recordar el zoom en cada pestaña',
  'setting.rememberZoom.desc': 'Al volver a una nota que tenía zoom en una pestaña, se vuelve a acercar, también tras reiniciar Obsidian. El zoom se descarta si su encabezado ya no existe.',
};

export default es;
