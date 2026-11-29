// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Not here: the `[[Note#Heading]]` link example inside a setting description.
const en = {
  // Commands, the editor menu and the heading picker
  'command.zoomHeading': 'Zoom into a heading…',
  'command.zoomIn': 'Zoom in on the heading or list item at the cursor',
  'command.zoomParent': 'Zoom out one level',
  'command.zoomOut': 'Zoom out to the whole note',
  'menu.zoomIn': 'Zoom in',
  'picker.placeholder': 'Zoom into a heading',
  'notice.noHeadings': 'This note has no headings.',
  'crumb.note': 'Note',

  // Settings
  'setting.zoomOnBullet.name': 'Zoom in when clicking a bullet',
  'setting.zoomOnBullet.desc': 'Click the bullet of a list item in Live Preview to zoom into it. Headings and list items also have the Zoom in command and the editor menu.',
  'setting.escapeZoomsOut.name': 'Escape zooms out',
  'setting.escapeZoomsOut.desc': 'While zoomed, pressing Escape in the editor goes up one level, and out of the zoom at the top. Leave it off if you use Vim key bindings.',
  'setting.zoomOnLink.name': 'Open links to a heading zoomed in',
  'setting.zoomOnLink.desc': 'Following a link such as [[Note#Heading]] or a link to a list item opens the note zoomed into that section or item. Links to a whole note are not affected.',
  'setting.rememberZoom.name': 'Remember the zoom in each tab',
  'setting.rememberZoom.desc': 'Going back to a note that was zoomed in a tab zooms it again, also after restarting Obsidian. The zoom is dropped if its heading is gone.',
} as const;

export default en;
