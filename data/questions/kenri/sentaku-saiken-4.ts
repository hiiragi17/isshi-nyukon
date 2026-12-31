import type { Question } from "@/types";

/** q613 選択債権(不能・遡及効・第三者の選択)(民法409条・410条・411条)。Issue #1196 */
export const sentakuSaiken4: Question = {
  id: "q613",
  topicId: "q344",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q613 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "選択債権(不能・遡及効・第三者の選択)",
  law: "民法409条・410条・411条",
  scenario:
    "AがBに対し、甲か乙のいずれかを引き渡す債務を負う選択債権に関して、次の記述を判定せよ。",
  lesson: [
    "第三者の選択。第三者が選ぶ場合は、債権者か債務者への意思表示でする。第三者が選べないか選ばないときは、選択権は債務者に移る(409条)。",
    "不能と効力。不能が選択権者の過失によるときは、債権は残りのものについて存在する(410条)。選択は債権の発生の時にさかのぼるが、第三者の権利を害せない(411条)。",
  ],
  choices: [
    {
      segments: [
        "第三者Cが選択をすべき場合に、Cが選択をすることができないときは、選択権は、債務者Aに移転する。",
      ],
      correct: true,
      reasons: [
        { text: "第三者が選べないときは債務者に移るから", correct: true },
        { text: "債権者に移るから", correct: false },
        { text: "裁判所が決めるから", correct: false },
      ],
      explanation:
        "その通り(409条2項)。",
    },
    {
      segments: [
        "Aが選択権を有する場合にした選択は、債権の発生の時にさかのぼって効力を生じ、",
        "第三者の権利を害することもできる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "第三者の権利は害せないから", correct: true },
        { text: "遡及効は絶対だから", correct: false },
        { text: "登記があれば害せるから", correct: false },
      ],
      explanation:
        "誤り。第三者の権利を害することはできません(411条)。",
    },
    {
      segments: [
        "選択権を有するAの過失により甲の引渡しが不能になった場合、",
        "Aは、乙を引き渡すか、甲に代わる金銭を支払うかを選ぶことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債権は残る乙について存在するから", correct: true },
        { text: "金銭債務に変わるから", correct: false },
        { text: "債権が消えるから", correct: false },
      ],
      explanation:
        "誤り。債権は残存するもの(乙)について存在します(410条)。",
    },
    {
      segments: [
        "第三者Cが選択をすべき場合、",
        "Cの選択は、官報への掲載によってしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "当事者への意思表示によるから", correct: true },
        { text: "裁判所への申立てによるから", correct: false },
        { text: "書面が必要だから", correct: false },
      ],
      explanation:
        "誤り。債権者か債務者への意思表示によってします(409条1項)。",
    },
  ],
};
