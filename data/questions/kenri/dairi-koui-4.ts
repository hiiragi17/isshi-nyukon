import type { Question } from "@/types";

/** q652 代理行為(民法99条・101条・102条)。Issue #1302 */
export const dairiKoui4: Question = {
  id: "q652",
  topicId: "q275",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q652 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "代理行為",
  law: "民法99条・101条・102条",
  scenario:
    "Aは、Bに土地の売買の代理権を与えた。代理行為に関して判定せよ。",
  lesson: [
    "代理の効果。代理人が権限内で本人のためにすることを示してした意思表示は、本人に直接効力を生ずる(99条)。",
    "事情の有無の判断。錯誤・詐欺・善意悪意などは代理人を基準に決める。ただし本人の指図による行為では本人の知っていた事情も考慮される(101条)。",
  ],
  choices: [
    {
      segments: [
        "Bが代理権の範囲内で、Aのためにすることを示してCと売買契約を結んだときは、その効力は、Aに直接生じる。",
      ],
      correct: true,
      reasons: [
        { text: "顕名のある権限内の行為は本人に効果が帰属するから", correct: true },
        { text: "効果はまず代理人Bに生じてからAに移るから", correct: false },
        { text: "Aの追認がなければ効果が生じないから", correct: false },
      ],
      explanation:
        "権限内で本人のためと示せば、効果は本人に直接生じます。根拠: 99条1項",
    },
    {
      segments: [
        "Bが相手方Cにした意思表示が、Cの詐欺によるものであった場合、",
        "詐欺の有無は、本人Aを基準に判断する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "意思の不存在や詐欺の有無は代理人を基準に決めるから", correct: true },
        { text: "本人と代理人の両方が詐欺にあった場合に限るから", correct: false },
        { text: "詐欺は第三者を基準に判断するから", correct: false },
      ],
      explanation:
        "詐欺を受けたかどうかは、代理人で判断します。根拠: 101条1項",
    },
    {
      segments: [
        "Aから特定の土地を買うことを委託されたBがその土地を買った場合、Aは、",
        "自分が欠陥を知っていても、Bが知らなかったことを主張して責任を追及できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "本人は自ら知っていた事情について代理人の不知を主張できないから", correct: true },
        { text: "本人の認識は代理には影響しないから", correct: false },
        { text: "代理人の善意だけで判断されるから", correct: false },
      ],
      explanation:
        "本人が知っていた事情については、代理人が知らなかったことを主張できません。根拠: 101条3項",
    },
    {
      segments: [
        "Aが、成年被後見人Dを任意代理人に選んで土地を売らせた場合、Aは、",
        "Dが成年被後見人であることを理由に、その売買を取り消すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "制限行為能力者が代理人としてした行為は取り消せないから", correct: true },
        { text: "成年被後見人は代理人になれないから", correct: false },
        { text: "本人はいつでも代理行為を取り消せるから", correct: false },
      ],
      explanation:
        "自分で選んだ代理人が制限行為能力者でも、取り消せません。根拠: 102条",
    },
  ],
};
