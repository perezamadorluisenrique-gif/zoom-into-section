import type { Messages } from '../i18n.ts';

const zh: Messages = {
  'command.zoomHeading': '放大到某个标题…',
  'command.zoomIn': '放大到光标所在的标题或列表项',
  'command.zoomParent': '缩小一级',
  'command.zoomOut': '缩小到整篇笔记',
  'menu.zoomIn': '放大',
  'picker.placeholder': '放大到某个标题',
  'notice.noHeadings': '这篇笔记没有标题。',
  'crumb.note': '笔记',

  'setting.zoomOnBullet.name': '点击项目符号时放大',
  'setting.zoomOnBullet.desc': '在实时预览中点击列表项的项目符号即可放大到该项。标题和列表项也可使用“放大”命令和编辑器菜单。',
  'setting.escapeZoomsOut.name': '按 Esc 缩小',
  'setting.escapeZoomsOut.desc': '放大状态下，在编辑器中按 Esc 会上移一级，到顶层时退出放大。如果你使用 Vim 键位，请保持关闭。',
  'setting.zoomOnLink.name': '以放大状态打开指向标题的链接',
  'setting.zoomOnLink.desc': '点击 [[Note#Heading]] 这样的链接或指向列表项的链接时，笔记会放大到对应的章节或列表项。指向整篇笔记的链接不受影响。',
  'setting.rememberZoom.name': '记住每个标签页的放大状态',
  'setting.rememberZoom.desc': '回到某个标签页中曾放大的笔记时会再次放大，重启 Obsidian 后也一样。如果对应的标题已不存在，放大状态会被丢弃。',
};

export default zh;
