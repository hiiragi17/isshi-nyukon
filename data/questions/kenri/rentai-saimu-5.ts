import type { Question } from "@/types";

/** q578 連帯債務(履行の請求・相対的効力・取消し)(民法436条・437条・439条・441条)。Issue #1196 */
export const rentaiSaimu5: Question = {
  id: "q578",
  topicId: "q68",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q578 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "連帯債務(履行の請求・相対的効力・取消し)",
  law: "民法436条・437条・439条・441条",
  scenario:
    "A、B及びCがDに対して連帯債務を負う場合に関して、次の記述を判定せよ。",
  lesson: [
    "請求と無効・取消し。債権者は、一人にも全員にも、全部か一部の履行を請求できる(436条)。一人に無効や取消しの原因があっても、他の人の債務は影響を受けない(437条)。",
    "相対的効力。一人が相殺を援用すると債権は全員のために消滅する(439条1項)。それ以外の事由は、原則として他の人に効力を生じない(441条)。",
  ],
  choices: [
    {
      segments: [
        "Dは、A、B及びCに対し、同時に又は順次に、全部又は一部の履行を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "連帯債務の債権者は、誰にでも請求できるから", correct: true },
        { text: "負担部分しか請求できないから", correct: false },
        { text: "一人ずつにしか請求できないから", correct: false },
      ],
      explanation:
        "その通り(436条)。",
    },
    {
      segments: [
        "Aに法律行為の取消しの原因があってAの債務が取り消されても、B及びCの債務の効力は妨げられない。",
      ],
      correct: true,
      reasons: [
        { text: "一人の取消原因は他に影響しないから", correct: true },
        { text: "全員の債務が取り消されるから", correct: false },
        { text: "Aの負担部分だけ全員が免れるから", correct: false },
      ],
      explanation:
        "その通り(437条)。",
    },
    {
      segments: [
        "AがDに対して債権を有し、相殺を援用した場合、その効力は、",
        "Aの債務だけに及び、B及びCの債務は消滅しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相殺は全員の利益になるから", correct: true },
        { text: "Aだけの事情だから", correct: false },
        { text: "Dの承諾が必要だから", correct: false },
      ],
      explanation:
        "誤り。債権は全ての連帯債務者のために消滅します(439条1項)。",
    },
    {
      segments: [
        "DとCが別段の意思を表示していないときは、原則として、Bに生じた事由は、Cに対して効力を生じない。",
      ],
      correct: true,
      reasons: [
        { text: "相対的効力が原則だから", correct: true },
        { text: "全ての事由が全員に及ぶから", correct: false },
        { text: "Cの承諾があれば常に及ぶから", correct: false },
      ],
      explanation:
        "その通り(441条)。",
    },
  ],
};
