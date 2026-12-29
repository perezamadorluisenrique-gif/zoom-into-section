# Zoom Into Section

Working in a long note? Zoom into one heading or one bullet, and the rest gets out of the way until you come back.

[![Install free](https://raw.githubusercontent.com/perezamadorluisenrique-gif/zoom-into-section/main/docs/install-free.svg)](https://obsidian.md/plugins?id=zoom-into-section)

![A long note with three weeks of course notes; zooming in shows only Week 2, then only one bullet, and the bar on top brings the whole note back](https://raw.githubusercontent.com/perezamadorluisenrique-gif/zoom-into-section/main/docs/cover.gif)

**Start here:** click the bullet of any list item, or put the cursor under a heading, right-click and choose **Zoom in**. To go back, click the note’s name in the bar on top.

## Why this one

- **Headings and bullets, both**, in the note you are already in. No new tab, no split, no fold settings to turn on first.
- **You always know where you are.** The bar shows the path, and every step in it is a button. Each tab remembers its zoom, even after a restart.
- **Nothing in your note changes.** Zooming only hides lines, and there are no network requests.
- **Coming from Zoom?** It has had no update since 2023. This does the same, plus **Zoom into a heading…** from a list and links that open already zoomed.

Free and open source, on desktop and mobile.

By the same author: [35 more free plugins](https://perezamadorluisenrique-gif.github.io/catalog/) and [a small shop](https://plugins.bolsterfy.com/obsidian-plugins?ref=readme-top-zoom-into-section).

## How it works

Put the cursor on a heading, or anywhere in its section, and run **Zoom in on
the heading or list item at the cursor**. Put it on a list item and you get that
item with everything nested under it.

The bar above the note shows where you are, from the note's name down. Click
any crumb to zoom to that level, or the first one to see the whole note again.

Works in Live Preview and in source mode. In reading view the note shows in full.

## What you can do

| To | Do this |
|---|---|
| Zoom in | Run the command, use **Zoom in** in the editor's right-click menu, or click a list bullet. |
| Zoom into any heading | Run **Zoom into a heading…** and pick it from the list. |
| Zoom to a parent | Click a crumb in the bar. |
| Go up one level | The command **Zoom out one level**. From the top level it shows the whole note. |
| Zoom out | Click the first crumb, run **Zoom out to the whole note**, or use the right-click menu. |

The commands have no hotkeys by default; set the ones you want in **Settings →
Hotkeys**, for example Ctrl/Cmd + `.` to zoom in.

## Links, headings and tabs

- **Open links zoomed in.** Turn on **Open links to a heading zoomed in** and
  following `[[Note#Heading]]`, `[[#Heading]]`, a nested `[[Note#Heading#Subheading]]`
  or a link to a list item (`[[Note#^block-id]]`) opens the note zoomed into
  that section or item. It works for a click, Ctrl/Cmd + click in a new tab and
  anything else that opens a link. Links to a whole note, to a paragraph or to a
  heading that does not exist open the note as usual. It is off by default.
- **Zoom into a heading.** The command **Zoom into a heading…** lists the
  headings of the note; pick one to zoom straight into it, without moving the
  cursor first.
- **Each tab remembers its zoom.** Go to another note in a tab and come back, or
  use back and forward, and the note is zoomed as you left it. Tabs that are
  open when you quit are zoomed again when you start Obsidian. The zoom is kept
  as the heading's text, not a line number, so it follows the heading when the
  note changes above it, and is dropped if the heading is renamed or deleted.
  Leaving the zoom forgets it.

## Good to know

- **The cursor stays inside.** The arrow keys, a click or Ctrl+End cannot move
  it out of what you see. Jumping to something hidden from elsewhere, such as
  the outline, a link or a search result, leaves the zoom instead, so you
  always see where you landed.
- **Headings and list items are found from the text**, ignoring `#` lines
  inside code blocks and the properties block.
- **Editing works as usual** while zoomed, and the bar follows renamed headings.

## Settings

| Setting | Default | What it does |
|---|---|---|
| Zoom in when clicking a bullet | on | Click the bullet of a list item in Live Preview to zoom into it. |
| Escape zooms out | off | While zoomed, Escape goes up one level, and out of the zoom at the top. Leave it off with Vim key bindings. |
| Open links to a heading zoomed in | off | Following a link to a heading or list item opens the note zoomed into it. |
| Remember the zoom in each tab | on | Coming back to a note that was zoomed in a tab, also after restarting Obsidian, zooms it again. |

## Coming from Zoom

This plugin does what [Zoom](https://github.com/vslinko/obsidian-zoom) does and
adds Zoom-out-one-level, clickable crumbs and the editor menu entry, and it
works without turning on **Fold heading** and **Fold indent** in Editor
settings. Turn the old plugin off first, or two bars will show. The old
plugin's hotkeys do not carry over, since plugins cannot read each other's
hotkeys: set new ones in Hotkeys.

## More plugins by Siulved54

Free, like this one:

- **[Section Numbering](https://obsidian.md/plugins?id=section-numbering)**: Number headings as an outline (1, 1.1, 1.2) and keep every link to them working when they renumber.
- **[Inline TOC](https://obsidian.md/plugins?id=inline-toc)**: Show a live table of contents inside any note with a toc code block, or insert a plain Markdown one.
- **[Line Editing Commands](https://obsidian.md/plugins?id=line-editing-commands)**: Duplicate, join, sort and reverse lines, insert blank lines and jump to a line number, with multi-cursor support.

[All 36 free plugins, with demos](https://perezamadorluisenrique-gif.github.io/catalog/)

### The shop

[![Visit the shop](https://raw.githubusercontent.com/perezamadorluisenrique-gif/zoom-into-section/main/docs/shop.svg)](https://plugins.bolsterfy.com/obsidian-plugins?ref=readme-zoom-into-section)

Zoom Into Section is free and complete: it has no paid version. The shop sells optional extras for some of my other plugins, one payment each, no subscription. [Book Studio Pro](https://plugins.bolsterfy.com/plugins/book-studio-pro?ref=readme-zoom-into-section) lays out a book ready to print, [Update Radar Pro](https://plugins.bolsterfy.com/plugins/update-radar-pro?ref=readme-zoom-into-section) takes your plugins back to a day that worked, and there are ready-made vaults for [a book](https://plugins.bolsterfy.com/plugins/kdp-book-vault?ref=readme-zoom-into-section) or [a thesis](https://plugins.bolsterfy.com/plugins/thesis-report-vault?ref=readme-zoom-into-section).

The settings tab ends with a short version of this list. It is fixed text: it loads nothing and sends nothing.

Follow new plugins and updates on X: [@luenpereza](https://x.com/luenpereza)

## Languages

**Interface languages:** English, 简体中文, 日本語, 한국어, Español, Deutsch, Français, Português (Brasil) and Русский, following Obsidian's language setting. A translation that reads wrong? [Open an issue](https://github.com/perezamadorluisenrique-gif/zoom-into-section/issues/new/choose) with the text and what it should say.

## Installation

In Obsidian, open **Settings → Community plugins → Browse** and search for
"Zoom Into Section".

## License

MIT
