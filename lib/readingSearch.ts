/**
 * 参考書モードの読み物を、語句で探す。
 * 空白で区切った語をすべて含む読み物を返す(AND)。全角・半角と大小文字は区別しない。
 */
import type { Reading, ReadingTable } from "@/types";

export type ReadingHit = {
  reading: Reading;
  /** 本文で見つかった箇所の前後(論点名・根拠条文だけで当たった場合は省く) */
  snippet?: string;
};

const BEFORE = 20;
const AFTER = 50;

const normalize = (s: string) => s.normalize("NFKC").toLowerCase();

export function searchTerms(query: string): string[] {
  return normalize(query).split(/\s+/).filter(Boolean);
}

/** 数字で始まる語は、直前が数字の箇所を除く(「35条」で「135条」に当てない) */
function find(text: string, term: string): number {
  for (let i = text.indexOf(term); i >= 0; i = text.indexOf(term, i + 1)) {
    if (!(/^\d/.test(term) && /\d/.test(text[i - 1] ?? ""))) return i;
  }
  return -1;
}

const tableTexts = (t?: ReadingTable) =>
  t ? [...t.headers, ...t.rows.flat(), t.caption ?? ""] : [];

function bodyTexts(r: Reading): string[] {
  return [
    ...(r.summary ?? []),
    ...r.sections.flatMap((s) => [
      s.heading,
      s.subtitle ?? "",
      ...s.body,
      ...(s.quote?.lines.flatMap((l) => [
        // 見出し(「品確法94条2項」など)と本文は、続けて1つの文字列にする
        `${l.label ?? ""} ${l.text}`.trim(),
        ...tableTexts(l.tableAfter),
      ]) ?? []),
      s.quote?.cite ?? "",
      ...tableTexts(s.table),
      ...(s.diagram?.nodes.flatMap((n) => [n.label, n.sub]) ?? []),
      ...(s.diagram?.edges.map((e) => e.label) ?? []),
      ...(s.flow?.nodes.map((n) => n.text) ?? []),
    ]),
  ];
}

function snippetOf(texts: string[], terms: string[]): string | undefined {
  for (const raw of texts) {
    const text = raw.normalize("NFKC");
    const lower = text.toLowerCase();
    for (const term of terms) {
      const i = find(lower, term);
      if (i < 0) continue;
      const start = Math.max(0, i - BEFORE);
      const end = Math.min(text.length, i + term.length + AFTER);
      return `${start > 0 ? "…" : ""}${text.slice(start, end)}${end < text.length ? "…" : ""}`;
    }
  }
  return undefined;
}

/** 論点名か根拠条文に全部の語がある読み物を、本文だけで当たるものより前に並べる */
export function searchReadings(readings: Reading[], query: string): ReadingHit[] {
  const terms = searchTerms(query);
  if (terms.length === 0) return [];
  const head: ReadingHit[] = [];
  const body: ReadingHit[] = [];
  for (const reading of readings) {
    const title = normalize(`${reading.title}\n${reading.law}\n${reading.category}`);
    const texts = bodyTexts(reading);
    const all = `${title}\n${normalize(texts.join("\n"))}`;
    if (!terms.every((t) => find(all, t) >= 0)) continue;
    const inTitle = terms.every((t) => find(title, t) >= 0);
    (inTitle ? head : body).push({ reading, snippet: snippetOf(texts, terms) });
  }
  return [...head, ...body];
}
