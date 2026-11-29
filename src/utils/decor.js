const TILTS = [-1.6, 1.2, -0.7, 0.9, -1.1, 1.5, 0.4, -0.3];
const STICKERS = { 0: 'WOW!', 6: 'COOL!', 11: 'HOT!' };

export function hashString(text) {
  let hash = 0;
  for (let index = 0; index < text.length; index += 1) {
    hash = (hash * 31 + text.charCodeAt(index)) >>> 0;
  }
  return hash;
}

export function tiltFor(text) {
  return `${TILTS[hashString(text) % TILTS.length]}deg`;
}

export function stickerFor(text) {
  return STICKERS[hashString(`${text}!`) % 16] || null;
}

export function stickerAngle(text) {
  return `${(hashString(`${text}?`) % 25) - 12}deg`;
}

export function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}
