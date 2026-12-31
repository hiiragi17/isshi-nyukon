import type { Question } from "@/types";

/** q513 消滅時効(効力の範囲と完成の猶予)(民法153条・160条・161条・168条)。Issue #1096 */
export const shoumetsuJikou4: Question = {
  id: "q513",
  topicId: "q44",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q513 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "消滅時効(効力の範囲と完成の猶予)",
  law: "民法153条・160条・161条・168条",
  scenario:
    "時効の完成猶予などについて、次の記述を判定せよ。",
  lesson: [
    "効力の範囲。裁判上の請求や強制執行による完成猶予・更新は、当事者と承継人の間だけで効力を持つ(153条1項)。",
    "完成の猶予。相続財産は、相続人の確定などから6か月、天災で手続ができないときは障害の消滅から3か月は完成しない(160条・161条)。定期金債権は、各債権を行使できると知った時から10年で消滅する(168条1項)。",
  ],
  choices: [
    {
      segments: [
        "裁判上の請求による時効の完成猶予又は更新は、その事由が生じた当事者及びその承継人の間においてのみ、効力を有する。",
      ],
      correct: true,
      reasons: [
        { text: "当事者と承継人だけに、効力が及ぶから", correct: true },
        { text: "誰に対しても、効力が及ぶから", correct: false },
        { text: "当事者だけで、承継人には及ばないから", correct: false },
      ],
      explanation:
        "その通り(153条1項)。",
    },
    {
      segments: [
        "相続財産に関しては、相続人が確定した時から",
        "1年を経過するまでの間は、時効は、完成しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "猶予の期間は、6か月だから", correct: true },
        { text: "相続財産には、時効がないから", correct: false },
        { text: "猶予の期間は、3年だから", correct: false },
      ],
      explanation:
        "誤り。6か月です(160条)。",
    },
    {
      segments: [
        "時効の期間の満了の時に天災により裁判上の請求ができないときでも、",
        "時効は、障害の消滅を待たずに完成する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "障害の消滅から3か月は完成しないから", correct: true },
        { text: "天災があれば、時効は永久に完成しないから", correct: false },
        { text: "天災は、時効と関係がないから", correct: false },
      ],
      explanation:
        "誤り。3か月の猶予があります(161条)。",
    },
    {
      segments: [
        "定期金の債権は、債権者が各債権を行使することができることを知った時から",
        "5年間行使しないときは、時効によって消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "知った時からは、10年だから", correct: true },
        { text: "定期金には、時効がないから", correct: false },
        { text: "知った時からは、20年だから", correct: false },
      ],
      explanation:
        "誤り。10年です(168条1項)。",
    },
  ],
};
