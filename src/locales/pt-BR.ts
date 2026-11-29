import type { Messages } from '../i18n.ts';

const ptBR: Messages = {
  'command.zoomHeading': 'Ampliar um título…',
  'command.zoomIn': 'Ampliar o título ou item de lista no cursor',
  'command.zoomParent': 'Reduzir um nível',
  'command.zoomOut': 'Reduzir para a nota inteira',
  'menu.zoomIn': 'Ampliar',
  'picker.placeholder': 'Ampliar um título',
  'notice.noHeadings': 'Esta nota não tem títulos.',
  'crumb.note': 'Nota',

  'setting.zoomOnBullet.name': 'Ampliar ao clicar em um marcador',
  'setting.zoomOnBullet.desc': 'Clique no marcador de um item de lista no Live Preview para ampliá-lo. Títulos e itens de lista também têm o comando Ampliar e o menu do editor.',
  'setting.escapeZoomsOut.name': 'Escape reduz',
  'setting.escapeZoomsOut.desc': 'Com o zoom ativo, pressionar Escape no editor sobe um nível e, no topo, sai do zoom. Deixe desativado se você usa atalhos do Vim.',
  'setting.zoomOnLink.name': 'Abrir links para um título já ampliados',
  'setting.zoomOnLink.desc': 'Seguir um link como [[Note#Heading]] ou um link para um item de lista abre a nota ampliada nessa seção ou item. Links para uma nota inteira não são afetados.',
  'setting.rememberZoom.name': 'Lembrar o zoom em cada aba',
  'setting.rememberZoom.desc': 'Voltar a uma nota que estava ampliada em uma aba a amplia de novo, inclusive após reiniciar o Obsidian. O zoom é descartado se o título não existir mais.',
};

export default ptBR;
