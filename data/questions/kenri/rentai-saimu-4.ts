import type { Question } from "@/types";

/** q507 連帯債務(通知と無資力者の分担)(民法443条・444条)。Issue #1096 */
export const rentaiSaimu4: Question = {
  id: "q507",
  topicId: "q68",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q507 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "連帯債務(通知と無資力者の分担)",
  law: "民法443条・444条",
  scenario:
    "A、B及びCがDに対して連帯して債務を負っている場合について、次の記述を判定せよ。",
  lesson: [
    "通知を怠った場合。他の連帯債務者がいると知りつつ通知せずに弁済した者には、他の者は債権者に対抗できた事由を、負担部分について主張できる(443条1項)。事後の通知を怠り、他の者が善意で弁済したときは、その者は自分の弁済を有効とみなせる(同条2項)。",
    "無資力者がいる場合。償還できない部分は、求償者と資力のある者が、各自の負担部分に応じて分担する(444条1項)。償還を受けられないことに求償者の過失があるときは、分担を請求できない(同条3項)。",
  ],
  choices: [
    {
      segments: [
        "連帯債務者の中に償還をする資力のない者があるときは、その償還をすることができない部分は、求償者及び他の資力のある者の間で、各自の負担部分に応じて分割して負担する。",
      ],
      correct: true,
      reasons: [
        { text: "資力のある者が、負担部分に応じて分担するから", correct: true },
        { text: "求償者が、全部を一人で負担するから", correct: false },
        { text: "債権者が、不足分を負担するから", correct: false },
      ],
      explanation:
        "その通り(444条1項)。",
    },
    {
      segments: [
        "Bが、債権者Dに対抗できる事由を有していても、",
        "他の連帯債務者があると知りながら通知せずに弁済したAに対しては、その事由を主張することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "通知なしの弁済には、負担部分について対抗できるから", correct: true },
        { text: "弁済があれば、抗弁はすべて消えるから", correct: false },
        { text: "抗弁は、債権者にだけ主張できるから", correct: false },
      ],
      explanation:
        "誤り。負担部分について主張できます(443条1項)。",
    },
    {
      segments: [
        "Aが、他の連帯債務者がいることを知りながら、弁済をした後の通知を怠り、そのためBが善意で弁済をした場合でも、",
        "Bは、自分の弁済を有効であったものとみなすことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "善意で弁済した者は、有効とみなせるから", correct: true },
        { text: "先にした弁済が、常に優先するから", correct: false },
        { text: "後の弁済は、常に不当利得になるだけだから", correct: false },
      ],
      explanation:
        "誤り。有効とみなすことができます(443条2項)。",
    },
    {
      segments: [
        "償還を受けることができないことについて求償者に過失がある場合でも、",
        "求償者は、他の連帯債務者に対して分担を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "過失があるときは、分担を請求できないから", correct: true },
        { text: "分担の請求は、過失と関係がないから", correct: false },
        { text: "無資力者の分は、常に全員で分担するから", correct: false },
      ],
      explanation:
        "誤り。請求できません(444条3項)。",
    },
  ],
};
