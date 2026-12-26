/** ダッシュボードの2軸(本試験形式の正解率 / 全肢決着率)。集計は lib/exam-stats(#644) */
import type { ExamStats } from "@/lib/exam-stats";
import { CARD, LINE, MUTED, SERIF, RADIUS, INK } from "@/lib/tokens";
import { Eyebrow } from "@/components/Eyebrow";

function Axis({ label, num, den }: { label: string; num: number; den: number }) {
  return (
    <div style={{ flex: 1, textAlign: "center" }}>
      <div style={{ fontSize: 11.5, color: MUTED }}>{label}</div>
      <div style={{ fontFamily: SERIF, fontSize: 24, fontWeight: 700 }}>
        {den === 0 ? "—" : `${Math.round((num / den) * 100)}%`}
      </div>
      <div style={{ fontSize: 11, color: MUTED }}>
        {num} / {den} 回
      </div>
    </div>
  );
}

export function ExamStatsCard({ stats }: { stats: ExamStats }) {
  return (
    <div
      style={{
        background: CARD,
        border: `1px solid ${LINE}`,
        borderRadius: RADIUS,
        padding: "16px 18px",
        marginBottom: 12,
      }}
    >
      <div style={{ marginBottom: 10 }}>
        <Eyebrow>本試験形式</Eyebrow>
        <div
          style={{
            fontFamily: SERIF,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 1,
            marginTop: 3,
          }}
        >
          正解と決着の二軸
        </div>
      </div>

      {stats.total === 0 ? (
        <div
          style={{
            color: MUTED,
            fontSize: 12.5,
            textAlign: "center",
            padding: "14px 0",
            lineHeight: 1.9,
          }}
        >
          本試験形式の記録はまだありません。
        </div>
      ) : (
        <>
          <div style={{ display: "flex", gap: 8 }}>
            <Axis label="本試験形式の正解率" num={stats.correct} den={stats.total} />
            <Axis label="全肢決着率" num={stats.cleared} den={stats.decided} />
          </div>
          <div style={{ fontSize: 12, color: INK, lineHeight: 1.9, marginTop: 10 }}>
            <div>決着できたのに外した(形式への慣れ不足): {stats.clearedButWrong} 回</div>
            <div>決着できず外した(知識不足): {stats.bothMissed} 回</div>
          </div>
        </>
      )}
    </div>
  );
}
