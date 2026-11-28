import { parsePage } from './parsePage';
import { API_URL, toAbsoluteUrl } from './urls';

const titlesCache = new Map();
const summaryCache = new Map();
const detailCache = new Map();

const SUMMARY_CHUNK_SIZE = 20;

function memoize(cache, key, loader) {
  if (!cache.has(key)) {
    const promise = loader().catch((error) => {
      cache.delete(key);
      throw error;
    });
    cache.set(key, promise);
  }
  return cache.get(key);
}

async function request(params) {
  const query = new URLSearchParams({ format: 'json', formatversion: '2', origin: '*', ...params });

  let response;
  try {
    response = await fetch(`${API_URL}?${query}`);
  } catch {
    throw new Error('The archive could not be reached. Check your connection and try again.');
  }

  if (!response.ok) {
    throw new Error(`The archive answered with status ${response.status}.`);
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('The archive sent an answer that could not be read.');
  }

  if (data.error) {
    if (data.error.code === 'missingtitle') {
      throw new Error('This page is not recorded in the archive.');
    }
    throw new Error(data.error.info || 'The archive refused the request.');
  }

  return data;
}

async function fetchAllMembers(category) {
  let titles = [];
  let cursor = {};
  do {
    const data = await request({
      action: 'query',
      list: 'categorymembers',
      cmtitle: `Category:${category}`,
      cmnamespace: '0',
      cmtype: 'page',
      cmlimit: 'max',
      ...cursor
    });
    titles = titles.concat(data.query.categorymembers.map((member) => member.title));
    cursor = data.continue;
  } while (cursor);
  return [...new Set(titles)];
}

export async function getSectionTitles(section) {
  const titles = await memoize(titlesCache, section.category, () => fetchAllMembers(section.category));
  const excluded = new Set(section.exclude.map((title) => title.toLowerCase()));
  const hub = section.category.toLowerCase();
  return titles.filter((title) => {
    const lower = title.toLowerCase();
    return lower !== hub && !excluded.has(lower) && !title.includes('/');
  });
}

async function fetchSummaryChunk(titles, size) {
  const pages = {};
  let cursor = {};
  do {
    const data = await request({
      action: 'query',
      prop: 'pageimages|extracts',
      titles: titles.join('|'),
      piprop: 'thumbnail',
      pithumbsize: String(size),
      pilicense: 'any',
      exintro: '1',
      explaintext: '1',
      exsentences: '2',
      exlimit: 'max',
      ...cursor
    });
    (data.query?.pages || []).forEach((page) => {
      pages[page.title] = { ...pages[page.title], ...page };
    });
    cursor = data.continue;
  } while (cursor);
  return pages;
}

export async function getSummaries(titles, size = 480) {
  const keyOf = (title) => `${size}:${title}`;
  const missing = titles.filter((title) => !summaryCache.has(keyOf(title)));

  const chunks = [];
  for (let index = 0; index < missing.length; index += SUMMARY_CHUNK_SIZE) {
    chunks.push(missing.slice(index, index + SUMMARY_CHUNK_SIZE));
  }

  const results = await Promise.all(chunks.map((chunk) => fetchSummaryChunk(chunk, size)));

  results.forEach((pages, index) => {
    chunks[index].forEach((title) => {
      const page = pages[title];
      summaryCache.set(keyOf(title), {
        title,
        extract: page?.extract ? page.extract.trim() : '',
        image: page?.thumbnail?.source ? toAbsoluteUrl(page.thumbnail.source) : null
      });
    });
  });

  return Object.fromEntries(titles.map((title) => [title, summaryCache.get(keyOf(title))]));
}

async function loadPageDetail(title) {
  const data = await request({
    action: 'parse',
    page: title,
    prop: 'text|categories',
    redirects: '1',
    disableeditsection: '1',
    disablelimitreport: '1',
    disabletoc: '1'
  });

  const parsed = data.parse;
  const body = parsePage(parsed.text, parsed.title);
  const summaries = await getSummaries([parsed.title], 900);
  const summary = summaries[parsed.title];

  const categories = (parsed.categories || [])
    .filter((entry) => !entry.hidden)
    .map((entry) => (entry.category || entry['*'] || '').replace(/_/g, ' '))
    .filter(Boolean);

  return {
    title: parsed.title,
    image: summary?.image || body.image,
    intro: summary?.extract || '',
    facts: body.facts,
    sections: body.sections,
    links: body.links,
    categories
  };
}

export function getPageDetail(title) {
  return memoize(detailCache, title, () => loadPageDetail(title));
}

export async function pickRandomEntry(sections) {
  const section = sections[Math.floor(Math.random() * sections.length)];
  const titles = await getSectionTitles(section);
  if (!titles.length) {
    throw new Error('This section has no entries yet.');
  }
  const title = titles[Math.floor(Math.random() * titles.length)];
  return { section, title };
}
