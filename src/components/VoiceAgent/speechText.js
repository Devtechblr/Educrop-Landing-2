/** Remove markdown and emojis so text reads well aloud and as a caption. */
export function toPlainSpeech(raw = '') {
  return raw
    .replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/[*_`#]+/g, '')
    .replace(/^\s*(?:[-+•]|\d+[.)])\s+/gm, '')
    .replace(/\p{Extended_Pictographic}/gu, '')
    .replace(/\s*\n+\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Split an answer into the first sentence and the rest, so the first part can
 * start playing while the rest is still being prepared.
 */
export function splitForSpeech(text) {
  const sentences = text.match(/[^.!?।]+(?:[.!?।]+(?=\s|$)|$|[.!?।]+)/g)?.map((s) => s.trim()).filter(Boolean) || [];
  if (sentences.length < 2) return text ? [text] : [];
  let first = sentences[0];
  let i = 1;
  while (first.length < 25 && i < sentences.length) first += ` ${sentences[i++]}`;
  const rest = sentences.slice(i).join(' ');
  return rest ? [first, rest] : [first];
}
