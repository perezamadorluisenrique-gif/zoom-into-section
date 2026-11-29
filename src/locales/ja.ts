import type { Messages } from '../i18n.ts';

const ja: Messages = {
  'command.zoomHeading': '見出しにズームイン…',
  'command.zoomIn': 'カーソル位置の見出しまたはリスト項目にズームイン',
  'command.zoomParent': '1 つ上のレベルにズームアウト',
  'command.zoomOut': 'ノート全体にズームアウト',
  'menu.zoomIn': 'ズームイン',
  'picker.placeholder': '見出しにズームイン',
  'notice.noHeadings': 'このノートには見出しがありません。',
  'crumb.note': 'ノート',

  'setting.zoomOnBullet.name': '箇条書きの点をクリックしてズームイン',
  'setting.zoomOnBullet.desc': 'ライブプレビューでリスト項目の点をクリックすると、その項目にズームインします。見出しとリスト項目には「ズームイン」コマンドとエディターのメニューもあります。',
  'setting.escapeZoomsOut.name': 'Esc でズームアウト',
  'setting.escapeZoomsOut.desc': 'ズーム中にエディターで Esc を押すと 1 つ上のレベルに戻り、最上位ではズームを終了します。Vim のキーバインドを使う場合はオフのままにしてください。',
  'setting.zoomOnLink.name': '見出しへのリンクをズームインして開く',
  'setting.zoomOnLink.desc': '[[Note#Heading]] のようなリンクやリスト項目へのリンクをたどると、そのセクションまたは項目にズームインした状態でノートが開きます。ノート全体へのリンクには影響しません。',
  'setting.rememberZoom.name': 'タブごとにズームを記憶',
  'setting.rememberZoom.desc': 'タブ内でズームインしていたノートに戻ると、Obsidian を再起動した後でも再びズームインします。見出しがなくなった場合、ズームは破棄されます。',
};

export default ja;
