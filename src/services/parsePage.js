import { toAbsoluteUrl } from './urls';

const NOISE_SELECTOR = [
  'style',
  'script',
  'sup.reference',
  '.reference',
  '.mw-editsection',
  '.toc',
  '.navbox',
  '.hatnote',
  '.noprint',
  '.metadata',
  '.mw-empty-elt',
  '.thumb',
  'figure',
  '.gallery',
  '.mbox',
  '[style*="display:none"]',
  '[style*="display: none"]'
].join(',');

const INFOBOX_SELECTOR = '[class*="infobox"]';

const SKIPPED_HEADINGS = new Set([
  'references',
  'gallery',
  'see also',
  'external links',
  'navigation',
  'notes',
  'sources',
  'videos'
]);

const IGNORED_NAMESPACES = /^(File|Category|Template|Special|Help|User|Talk|Mod|Module|Gadget|MediaWiki|Hollow Knight Wiki):/i;

const MAX_SECTIONS = 14;
const MAX_BLOCKS = 40;
const MAX_LINKS = 12;

function clean(text) {
  return text
    .replace(/\u00a0/g, ' ')
    .replace(/\[\s*\d+\s*\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function pickImage(images) {
  for (const image of images) {
    const width = Number(image.getAttribute('width')) || 0;
    const source = image.getAttribute('src');
    if (source && (width === 0 || width >= 100)) return toAbsoluteUrl(source);
  }
  return null;
}

function extractImage(root) {
  return pickImage(root.querySelectorAll(`${INFOBOX_SELECTOR} img`)) || pickImage(root.querySelectorAll('img'));
}

function extractFacts(root) {
  const box = root.querySelector(INFOBOX_SELECTOR);
  if (!box) return [];
  const facts = [];
  box.querySelectorAll('tr').forEach((row) => {
    const label = row.querySelector('th');
    const value = row.querySelector('td');
    if (label && value) facts.push({ label: clean(label.textContent), value: clean(value.textContent) });
  });
  box.querySelectorAll('.pi-data').forEach((row) => {
    const label = row.querySelector('.pi-data-label');
    const value = row.querySelector('.pi-data-value');
    if (label && value) facts.push({ label: clean(label.textContent), value: clean(value.textContent) });
  });
  return facts.filter((fact) => fact.label && fact.value && fact.value.length < 160).slice(0, 10);
}

function readHeading(node, level) {
  if (node.matches(`h${level}`)) return clean(node.textContent);
  if (node.matches(`.mw-heading${level}`)) {
    const heading = node.querySelector(`h${level}`);
    return clean((heading || node).textContent);
  }
  return null;
}

function readTable(table) {
  const rows = Array.from(table.querySelectorAll('tr'))
    .map((row) =>
      Array.from(row.children)
        .filter((cell) => cell.tagName === 'TH' || cell.tagName === 'TD')
        .map((cell) => clean(cell.textContent))
    )
    .filter((cells) => cells.some(Boolean));
  if (rows.length < 2 || rows.length > 20) return null;
  const width = Math.max(...rows.map((cells) => cells.length));
  if (width > 8) return null;
  const firstRow = table.querySelector('tr');
  const hasHeader = firstRow ? Array.from(firstRow.children).every((cell) => cell.tagName === 'TH') : false;
  return {
    type: 'table',
    header: hasHeader ? rows[0] : null,
    rows: hasHeader ? rows.slice(1) : rows
  };
}

function buildSections(root) {
  const sections = [];
  let current = { heading: null, blocks: [] };

  const flush = () => {
    if (current.blocks.length) sections.push({ heading: current.heading, blocks: current.blocks.slice(0, MAX_BLOCKS) });
  };

  Array.from(root.children).forEach((node) => {
    const sectionHeading = readHeading(node, 2);
    if (sectionHeading !== null) {
      flush();
      current = { heading: sectionHeading, blocks: [] };
      return;
    }

    const subHeading = readHeading(node, 3);
    if (subHeading !== null) {
      if (subHeading) current.blocks.push({ type: 'subheading', text: subHeading });
      return;
    }

    if (node.matches('p')) {
      const text = clean(node.textContent);
      if (text.length > 1) current.blocks.push({ type: 'paragraph', text });
      return;
    }

    if (node.matches('ul, ol')) {
      const items = Array.from(node.querySelectorAll(':scope > li'))
        .map((item) => clean(item.textContent))
        .filter(Boolean)
        .slice(0, 30);
      if (items.length) current.blocks.push({ type: 'list', items });
      return;
    }

    if (node.matches('table')) {
      const table = readTable(node);
      if (table) current.blocks.push(table);
    }
  });

  flush();

  return sections
    .filter((section) => !SKIPPED_HEADINGS.has((section.heading || '').toLowerCase()))
    .slice(0, MAX_SECTIONS);
}

function collectLinks(root, currentTitle) {
  const found = [];
  root.querySelectorAll('a[href^="/w/"]').forEach((anchor) => {
    const title = anchor.getAttribute('title');
    if (!title || anchor.classList.contains('new')) return;
    if (IGNORED_NAMESPACES.test(title) || title === currentTitle || found.includes(title)) return;
    found.push(title);
  });
  return found.slice(0, MAX_LINKS);
}

export function parsePage(html, currentTitle) {
  const parsedDocument = new DOMParser().parseFromString(html, 'text/html');
  const root = parsedDocument.querySelector('.mw-parser-output') || parsedDocument.body;
  const facts = extractFacts(root);
  const image = extractImage(root);
  root.querySelectorAll(NOISE_SELECTOR).forEach((node) => node.remove());
  root.querySelectorAll(INFOBOX_SELECTOR).forEach((node) => node.remove());
  const sections = buildSections(root);
  const links = collectLinks(root, currentTitle);
  return { facts, image, sections, links };
}
