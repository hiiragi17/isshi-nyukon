import type { Question } from "@/types";

/** q244 表示規約の特定事項と物件の名称(セットバック・工事の中断・納戸・駅名)(○3つ) */
export const keihinHyoujihou2: Question = {
  id: "q244",
  topicId: "q57",
  verified: false,
  source: {
    level: "unverified",
    note: "新規追加(Issue #846)。2026-12-26 に AI が一次ソースの原文を取得して下書き照合した。人の承認はまだ。記録は docs/verification/zei-verification.md の q244",
  },
  lawVersion: {
    verifiedAgainst: "2024-10-01",
    driftChecked: "unchecked",
  },
  category: "税・その他",
  topic: "景品表示法",
  law: "不動産の表示に関する公正競争規約13条・15条・19条、同施行規則7条・9条",
  scenario:
    "不動産の表示に関する公正競争規約に関する次の記述を判定せよ。",
  lesson: [
    "セットバックを要する部分がある土地は、その旨を表示。その部分がおおむね10パーセント以上なら面積も明示(施行規則7条)。",
    "着工後に相当の期間中断していた新築住宅などは、着工の時期と中断の期間を明示(施行規則7条)。",
    "居室の基準を満たさない部屋は「納戸」等と表示する(施行規則9条)。",
    "物件の名称には、最寄りの駅の名称を使える(規約19条)。",
  ],
  choices: [
    {
      segments: [
        "セットバックを要する部分の面積がおおむね10パーセント以上である土地は、",
        "その旨に併せて、面積を明示しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "おおむね10パーセント以上のときは、面積の明示が必要とされているから",
          correct: true,
        },
        {
          text: "面積の明示は、50パーセント以上のときだけ必要とされているから",
          correct: false,
        },
        {
          text: "セットバックのことは、表示しなくてよいとされているから",
          correct: false,
        },
      ],
      explanation:
        "その通り。道路にとられる部分が大きいときは、面積も示します(施行規則7条)。",
    },
    {
      segments: [
        "建築工事の着手後に相当の期間中断していた新築住宅は、",
        "着手した時期と中断していた期間を明示しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "着手の時期と中断の期間の明示が定められているから",
          correct: true,
        },
        {
          text: "工事を再開すれば、中断のことは表示しなくてよいから",
          correct: false,
        },
        {
          text: "中断した建物は、広告することができないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。長く止まっていた工事は、いつ始めていつ止まっていたかを示します(施行規則7条)。",
    },
    {
      segments: [
        "採光の基準に適合せず、建築基準法上の居室と認められない部分であっても、",
        "広告では「洋室」などの居室として表示することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "居室と認められない部分は、「納戸」等と表示することとされているから",
          correct: true,
        },
        {
          text: "居室と認められない部分は、面積に含めて洋室と表示する決まりだから",
          correct: false,
        },
        {
          text: "居室と認められない部分は、広告に一切表示してはならないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。「納戸」などと表示します(表示規約施行規則9条)。",
    },
    {
      segments: [
        "物件の名称には、",
        "その物件の最寄りの駅の名称を用いることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "最寄りの駅の名称は、物件の名称に使えると定められているから",
          correct: true,
        },
        {
          text: "駅の名称は、物件の名称には一切使えないから",
          correct: false,
        },
        {
          text: "駅の名称を使えるのは、駅に直結している物件だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。最寄りの駅の名前は、物件の名前に使えます(表示規約19条1項)。",
    },
  ],
};
