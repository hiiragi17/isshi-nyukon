import type { Question } from "@/types";

/** q463 不当利得・事務管理(民法697条・700条・702条・703条)。Issue #1096 */
export const futouRitoku3: Question = {
  id: "q463",
  topicId: "q143",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「今日（12/30、日本時間の24時まで）は、q455〜q459（PR #1114）のあとも、返事を待たずに5問ずつ続けて進めてください。各回とも原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージします。子イシューは #1096 の下に作ってください。24時を過ぎたら新しい5問は始めないでください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q463 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "不当利得・事務管理",
  law: "民法697条・700条・702条・703条",
  scenario:
    "不当利得と事務管理について、次の記述を判定せよ。",
  lesson: [
    "返還の範囲。法律上の原因なく利益を受けた善意の受益者は、利益の存する限度で返還する(703条)。悪意の受益者は、利息を付けて返し、損害があれば賠償する(704条)。",
    "管理者の義務と権利。本人の意思を知っているか推知できるときは、それに従う(697条2項)。本人らが管理できるまで続ける。ただし継続が本人の意思に反するか不利なことが明らかなら別(700条)。有益な費用は償還を請求できる(702条1項)。本人の意思に反する管理では、本人が現に利益を受けている限度になる(同条3項)。",
  ],
  choices: [
    {
      segments: [
        "法律上の原因なく利益を受けた善意の受益者は、その利益の存する限度において、これを返還する義務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "善意の受益者は、現に残る利益を返せば足りるから", correct: true },
        { text: "善意の受益者は、返還の義務を一切負わないから", correct: false },
        { text: "善意でも、利息を付けて全部返すことになるから", correct: false },
      ],
      explanation:
        "その通り(703条)。",
    },
    {
      segments: [
        "管理者は、本人の意思を知っているとき、又はこれを推知することができるときは、その意思に従って事務管理をしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "本人の意思が分かるときは、それに従うことになるから", correct: true },
        { text: "事務管理は、管理者の考えで自由にできるから", correct: false },
        { text: "本人の意思に従うのは、委任がある場合だけだから", correct: false },
      ],
      explanation:
        "その通り(697条2項)。",
    },
    {
      segments: [
        "本人の意思に反しない事務管理をした管理者は、本人のために有益な費用を支出したときは、本人に対し、その償還を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "有益な費用は、本人に償還を請求できるから", correct: true },
        { text: "義務がないのに始めた以上、費用は自己負担だから", correct: false },
        { text: "請求できるのは、本人が事前に承諾した費用だけだから", correct: false },
      ],
      explanation:
        "その通り(702条1項)。",
    },
    {
      segments: [
        "事務の管理を始めた管理者は、本人が管理をすることができるようになる前であっても、",
        "理由を問わず、いつでも事務管理をやめることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "原則として、本人が管理できるまで継続する義務があるから", correct: true },
        { text: "始めた事務管理は、本人が許すまで一生続けるから", correct: false },
        { text: "やめるには、家庭裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。継続義務があります(700条)。",
    },
  ],
};
