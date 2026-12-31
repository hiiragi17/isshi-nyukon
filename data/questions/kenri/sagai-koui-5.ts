import type { Question } from "@/types";

/** q664 詐害行為取消権(民法424条・425条・426条)。Issue #1302 */
export const sagaiKoui5: Question = {
  id: "q664",
  topicId: "q271",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q664 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "詐害行為取消権",
  law: "民法424条・425条・426条",
  scenario:
    "Aは、Bに債権を持っている。Bが、Aを害することを知ってCに土地を贈与した。詐害行為取消請求に関して判定せよ。",
  lesson: [
    "要件。債権者を害することを知った行為を裁判所に請求して取り消す。受益者が害することを知らなければ不可(424条1項)。",
    "制限。財産権を目的としない行為や強制執行できない債権では不可。訴えは知った時から2年、行為から10年まで(424条・426条)。",
  ],
  choices: [
    {
      segments: [
        "Aが詐害行為取消請求をすることができるのは、Aの債権がBの贈与の前の原因に基づいて生じたものである場合に限られる。",
      ],
      correct: true,
      reasons: [
        { text: "被保全債権は行為より前の原因が必要だから", correct: true },
        { text: "行為の後の原因の債権でも請求できるから", correct: false },
        { text: "債権の発生時期は問わないから", correct: false },
      ],
      explanation:
        "取り消せるのは、行為より前の原因で生じた債権を持つ人です。根拠: 424条3項",
    },
    {
      segments: [
        "Bの贈与の取消しは、",
        "AがCに対して、裁判外で意思表示をするだけですることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "取消しは裁判所に請求して行うから", correct: true },
        { text: "内容証明を送れば取り消せるから", correct: false },
        { text: "Bの同意があれば取り消せるから", correct: false },
      ],
      explanation:
        "詐害行為の取消しは、裁判所に請求します。根拠: 424条1項",
    },
    {
      segments: [
        "Bの贈与に係る詐害行為取消請求の訴えは、",
        "贈与の時から5年が経過すれば、Aが詐害の事実を知らなくても提起することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期間は知った時から2年か行為から10年だから", correct: true },
        { text: "知った時から5年で時効になるから", correct: false },
        { text: "期間の制限はないから", correct: false },
      ],
      explanation:
        "知ってから2年、行為から10年で提起できなくなります。根拠: 426条",
    },
    {
      segments: [
        "詐害行為取消請求を認容する確定判決は、",
        "請求をしたAとCとの間でのみ効力を有し、Bには及ばない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "判決は債務者と全債権者にも効力を有するから", correct: true },
        { text: "判決の効力は当事者間に限るから", correct: false },
        { text: "債務者には別の訴えが必要だから", correct: false },
      ],
      explanation:
        "認容判決の効力は、債務者と全債権者にも及びます。根拠: 425条",
    },
  ],
};
