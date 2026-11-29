import type { Messages } from '../i18n.ts';

const ko: Messages = {
  'command.zoomHeading': '제목으로 확대…',
  'command.zoomIn': '커서 위치의 제목 또는 목록 항목으로 확대',
  'command.zoomParent': '한 단계 축소',
  'command.zoomOut': '노트 전체로 축소',
  'menu.zoomIn': '확대',
  'picker.placeholder': '제목으로 확대',
  'notice.noHeadings': '이 노트에는 제목이 없습니다.',
  'crumb.note': '노트',

  'setting.zoomOnBullet.name': '글머리 기호를 클릭해 확대',
  'setting.zoomOnBullet.desc': '실시간 미리보기에서 목록 항목의 글머리 기호를 클릭하면 그 항목으로 확대합니다. 제목과 목록 항목에는 확대 명령과 편집기 메뉴도 있습니다.',
  'setting.escapeZoomsOut.name': 'Esc로 축소',
  'setting.escapeZoomsOut.desc': '확대 중에 편집기에서 Esc를 누르면 한 단계 올라가고, 맨 위에서는 확대에서 벗어납니다. Vim 키 바인딩을 쓴다면 꺼 두세요.',
  'setting.zoomOnLink.name': '제목 링크를 확대된 상태로 열기',
  'setting.zoomOnLink.desc': '[[Note#Heading]] 같은 링크나 목록 항목 링크를 따라가면 해당 섹션이나 항목으로 확대된 상태로 노트가 열립니다. 노트 전체 링크에는 영향이 없습니다.',
  'setting.rememberZoom.name': '탭마다 확대 상태 기억',
  'setting.rememberZoom.desc': '탭에서 확대되어 있던 노트로 돌아오면 Obsidian을 다시 시작한 뒤에도 다시 확대합니다. 제목이 없어지면 확대 상태는 버려집니다.',
};

export default ko;
