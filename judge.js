export function normalize(value) {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/\b(?:doctor|mister|junior)\b/gu, word => ({ doctor: "dr", mister: "mr", junior: "jr" })[word])
    .replace(/\b(?:jr|sr)\b/gu, "").replace(/^the\b/u, "").replace(/[^\p{L}\p{N}]/gu, "");
}

function similar(a, b) {
  if (a.length < 7 || b.length < 7 || a[0] !== b[0] ||
      a.replace(/\D/gu, "") !== b.replace(/\D/gu, "") || Math.abs(a.length - b.length) > 1) return false;
  const i = [...a].findIndex((letter, pos) => letter !== b[pos]);
  if (i < 0) return Math.abs(a.length - b.length) === 1;
  if (a.length === b.length) {
    return a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  }
  const [shorter, longer] = a.length < b.length ? [a, b] : [b, a];
  return shorter.slice(i) === longer.slice(i + 1);
}

export function evaluate(question, input, confirmation = "") {
  const key = normalize(input);
  if (!key) return { kind: "empty" };
  const choices = question.answers.map(item => ({ item, keys: [item.label, ...item.aliases].map(normalize) }));
  const exact = choices.filter(({ keys }) => keys.includes(key));
  if (exact.length === 1) return { kind: "correct", answer: exact[0].item };
  if (exact.length > 1) return { kind: "ambiguous" };
  // Exact title and personal-name qualifications win over fuzzy title variants.
  const guesses = choices.filter(({ keys }) => keys.some(alias => similar(key, alias)));
  if (guesses.length !== 1) return { kind: guesses.length ? "ambiguous" : "unknown" };
  if (confirmation === key) return { kind: "correct", answer: guesses[0].item };
  return { kind: "confirm", key, label: guesses[0].item.label };
}

