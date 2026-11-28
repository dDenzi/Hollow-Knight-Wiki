export const DEFAULT_HUE = '#ff7a1f';
export const FAVOURITES_HUE = '#f2d680';

export const SECTIONS = [
  {
    id: 'bosses',
    label: 'Bosses',
    noun: 'bosses',
    category: 'Bosses (Hollow Knight)',
    hue: '#ff4466',
    glyph: 'nail',
    tagline: 'Wardens, champions and fallen gods.',
    blurb: 'Every fight with a title card and a battle theme, from the False Knight in the Crossroads to the Radiance at the end of the dream.',
    searchLabel: 'Search bosses by name',
    exclude: []
  },
  {
    id: 'enemies',
    label: 'Enemies',
    noun: 'enemies',
    category: 'Enemies (Hollow Knight)',
    hue: '#ff7a1f',
    glyph: 'thorn',
    tagline: 'Everything that crawls, flies and bites.',
    blurb: 'The bugs, husks and horrors of Hallownest. Learn what lives in each cavern before it learns about you.',
    searchLabel: 'Search enemies by name',
    exclude: []
  },
  {
    id: 'charms',
    label: 'Charms',
    noun: 'charms',
    category: 'Charms',
    hue: '#86ecff',
    glyph: 'charm',
    tagline: 'Trinkets that change how you fight.',
    blurb: 'Notch-hungry trinkets that rewrite how the Knight strikes, heals and moves.',
    searchLabel: 'Search charms by name',
    exclude: ['Charms', 'Notch', 'Notches', 'Overcharming', 'Synergies']
  },
  {
    id: 'areas',
    label: 'Areas',
    noun: 'areas',
    category: 'Areas (Hollow Knight)',
    hue: '#8ae09a',
    glyph: 'arch',
    tagline: 'Every cavern, city and grave.',
    blurb: 'From the quiet streets of Dirtmouth down to the Abyss, every region and what waits inside it.',
    searchLabel: 'Search areas by name',
    exclude: []
  }
];

export const FALLBACK_SECTION = {
  id: 'wiki',
  label: 'Wiki',
  noun: 'entries',
  hue: DEFAULT_HUE,
  glyph: 'arch'
};

export const getSection = (id) => SECTIONS.find((section) => section.id === id);

export const resolveSection = (id) => getSection(id) || FALLBACK_SECTION;
