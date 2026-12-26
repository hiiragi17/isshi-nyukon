"use client";

/** 本試験形式の開始画面(#659)。問数と分野を選んで始める */
import type { Category } from "@/types";
import { SESSION_COUNTS, WEIGHTED_COUNT, weightedBreakdown, type ExamSessionOptions } from "@/lib/exam-session";
import { CATEGORY_ORDER } from "@/lib/categories";
import { INK, CARD, AI_BLUE, MUTED, LINE, SERIF, RADIUS } from "@/lib/tokens";
import { card } from "@/lib/gameStyles";
import { Eyebrow } from "@/components/Eyebrow";

function Chip({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      style={{
        minHeight: 48,
        padding: "8px 16px",
        fontFamily: SERIF,
        fontSize: 15,
        fontWeight: on ? 800 : 400,
        color: on ? CARD : INK,
        background: on ? AI_BLUE : CARD,
        border: `2px solid ${on ? AI_BLUE : LINE}`,
        borderRadius: RADIUS,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

const heading = { fontFamily: SERIF, fontSize: 15, margin: "0 0 10px", display: "block" } as const;
const note = { fontSize: 12, color: MUTED, lineHeight: 1.8, margin: "10px 0 0" } as const;

export function ExamStart({
  options,
  onChange,
  onStart,
}: {
  options: ExamSessionOptions;
  onChange: (next: ExamSessionOptions) => void;
  onStart: () => void;
}) {
  const { count, categories, weighted } = options;
  const toggle = (c: Category) =>
    onChange({
      ...options,
      categories: categories.includes(c)
        ? categories.filter((x) => x !== c)
        : [...categories, c],
    });

  return (
    <>
      <Eyebrow>本試験形式</Eyebrow>
      <h1 style={{ fontFamily: SERIF, fontSize: 18, margin: "4px 0 16px" }}>
        何問、どの分野を解きますか
      </h1>

      <div role="group" aria-label="問数" style={{ ...card, marginBottom: 12 }}>
        <b style={heading}>問数</b>
        <div style={{ display: "flex", gap: 8 }}>
          {SESSION_COUNTS.map((n) => (
            <Chip
              key={n}
              on={count === n}
              // 配分できるのは5問だけなので、ほかの問数では指定を外す
              onClick={() => onChange({ ...options, count: n, weighted: n === WEIGHTED_COUNT && weighted })}
            >
              {n}問
            </Chip>
          ))}
        </div>
      </div>

      <div role="group" aria-label="分野" style={{ ...card, marginBottom: 12 }}>
        <b style={heading}>分野</b>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {CATEGORY_ORDER.map((c) => (
            <Chip key={c} on={categories.includes(c)} onClick={() => toggle(c)}>
              {c}
            </Chip>
          ))}
        </div>
        <p style={note}>選ばなければ、全分野から出します。苦手な問題を先に出します。</p>
        {count === WEIGHTED_COUNT && (
          <div style={{ marginTop: 12 }}>
            <Chip on={weighted} onClick={() => onChange({ ...options, weighted: !weighted })}>
              本試験の配分で割り振る
            </Chip>
            {weighted && (
              <p style={note}>
                {weightedBreakdown(count, categories)
                  .map((b) => `${b.category} ${b.count}問`)
                  .join("・")}
              </p>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onStart}
        style={{
          width: "100%",
          minHeight: 48,
          fontSize: 16,
          fontWeight: 700,
          fontFamily: SERIF,
          letterSpacing: 3,
          color: CARD,
          background: INK,
          border: "none",
          borderRadius: RADIUS,
          cursor: "pointer",
        }}
      >
        開廷する
      </button>
    </>
  );
}
