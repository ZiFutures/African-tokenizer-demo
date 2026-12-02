// Shortest-path tokenizer for the browser: finds the fewest vocabulary tokens that spell the text
// (dynamic programming over a trie). The same encoder is used for every vocabulary on the page,
// so differences come from the vocabularies. Approach learned from Team Bangweulu's winning tokenizer.
//
// Two vocabulary styles:
//  - ZiFutures export: {token_to_id, prepend_space: true}. Words start with a space; raw Unicode letters.
//  - Bangweulu: flat {token: id}; non-ASCII letters written as markers like "[U+00F4 LATIN SMALL LETTER O ...]".
//    We learn those markers from the vocabulary itself and turn typed text into the same form.

const MARKER = /\[U\+([0-9A-F]{4,6}) [^\]]+\]/g;
const UNKNOWN = "�";

class Tokenizer {
  constructor(vocab, { prependSpace = false, markers = true, name = "" } = {}) {
    this.prependSpace = prependSpace;
    this.useMarkers = markers;
    this.name = name;
    this.tokenToId = new Map(Object.entries(vocab).map(([t, id]) => [t, Number(id)]));
    this.idToToken = [];
    for (const [t, id] of this.tokenToId) this.idToToken[id] = t;
    this.root = new Map();
    this.markers = new Map(); // code point -> marker text
    for (const [t, id] of this.tokenToId) {
      if (!t) continue;
      let node = this.root;
      for (const ch of t) {
        if (!node.has(ch)) node.set(ch, new Map());
        node = node.get(ch);
      }
      node.set("", id);
      for (const m of t.matchAll(MARKER)) this.markers.set(parseInt(m[1], 16), m[0]);
    }
  }

  // Turn typed text into the vocabulary's ASCII-plus-markers form.
  normalize(text) {
    const unknown = [];
    if (!this.useMarkers) {
      const t = text.normalize("NFC");
      return { text: this.prependSpace && !t.startsWith(" ") ? " " + t : t, unknown };
    }
    let out = "";
    for (const ch of text.normalize("NFC")) {
      const cp = ch.codePointAt(0);
      if (cp < 128) { out += ch; continue; }
      if (this.markers.has(cp)) { out += this.markers.get(cp); continue; }
      const parts = [...ch.normalize("NFD")];
      if (parts.length > 1 && parts.every((p) => p.codePointAt(0) < 128 || this.markers.has(p.codePointAt(0)))) {
        out += parts.map((p) => (p.codePointAt(0) < 128 ? p : this.markers.get(p.codePointAt(0)))).join("");
      } else { out += UNKNOWN; unknown.push(ch); }
    }
    return { text: out, unknown };
  }

  // Backward DP, same as _encode_one in tokenizer.py. Returns [{id, start, end}] over the normalized text.
  encodeNormalized(text) {
    const chars = [...text];
    const n = chars.length;
    const dp = new Array(n + 1).fill(0), nextIdx = new Array(n), nextTok = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
      let bestCost = 1 + dp[i + 1], bestNext = i + 1, bestTok = this.tokenToId.get(chars[i]) ?? -1;
      let node = this.root.get(chars[i]);
      let curr = i + 1;
      while (node && curr < n) {
        node = node.get(chars[curr]);
        if (!node) break;
        curr++;
        if (node.has("")) {
          const cost = 1 + dp[curr];
          if (cost < bestCost) {
            bestCost = cost; bestNext = curr; bestTok = node.get("");
            if (cost === 1) break;
          }
        }
      }
      dp[i] = bestCost; nextIdx[i] = bestNext; nextTok[i] = bestTok;
    }
    const tokens = [];
    for (let c = 0; c < n; c = nextIdx[c]) tokens.push({ id: nextTok[c], text: chars.slice(c, nextIdx[c]).join("") });
    return tokens;
  }

  // Encode typed text. Each token comes back with what it looks like on screen.
  encode(text) {
    const { text: norm, unknown } = this.normalize(text);
    let u = 0;
    const added = this.prependSpace && !text.startsWith(" ");
    return this.encodeNormalized(norm).map((t, i) => ({
      id: t.id,
      surface: t.text.replace(MARKER, (_, hex) => String.fromCodePoint(parseInt(hex, 16))).replace(/�/g, () => unknown[u++] ?? "?").replace(i === 0 && added ? /^ / : /(?!)/, ""),
      unknown: t.id < 0,
    }));
  }
}

// Build a tokenizer from either vocabulary style.
Tokenizer.fromJSON = (data, name) => data.token_to_id
  ? new Tokenizer(data.token_to_id, { prependSpace: !!data.prepend_space, markers: false, name: name || data.name })
  : new Tokenizer(data, { markers: true, name });

window.Tokenizer = Tokenizer;
if (typeof module !== "undefined") module.exports = Tokenizer;
