import type { Messages } from '../i18n.ts';

const ru: Messages = {
  'command.zoomHeading': 'Приблизить к заголовку…',
  'command.zoomIn': 'Приблизить к заголовку или пункту списка под курсором',
  'command.zoomParent': 'Отдалить на один уровень',
  'command.zoomOut': 'Отдалить ко всей заметке',
  'menu.zoomIn': 'Приблизить',
  'picker.placeholder': 'Приблизить к заголовку',
  'notice.noHeadings': 'В этой заметке нет заголовков.',
  'crumb.note': 'Заметка',

  'setting.zoomOnBullet.name': 'Приближать по клику на маркер',
  'setting.zoomOnBullet.desc': 'Нажмите на маркер пункта списка в режиме Live Preview, чтобы приблизить его. У заголовков и пунктов списка также есть команда «Приблизить» и меню редактора.',
  'setting.escapeZoomsOut.name': 'Escape отдаляет',
  'setting.escapeZoomsOut.desc': 'При приближении Escape в редакторе поднимается на один уровень, а на верхнем выходит из приближения. Оставьте выключенным, если используете привязки клавиш Vim.',
  'setting.zoomOnLink.name': 'Открывать ссылки на заголовок приближенными',
  'setting.zoomOnLink.desc': 'Переход по ссылке вида [[Note#Heading]] или по ссылке на пункт списка открывает заметку, приближенную к этому разделу или пункту. Ссылки на всю заметку не затрагиваются.',
  'setting.rememberZoom.name': 'Помнить приближение в каждой вкладке',
  'setting.rememberZoom.desc': 'Возврат к заметке, приближенной во вкладке, снова приближает её, в том числе после перезапуска Obsidian. Приближение сбрасывается, если заголовка больше нет.',
};

export default ru;
