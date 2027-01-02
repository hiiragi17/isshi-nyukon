import type { Question } from "@/types";

/** q860 業務処理の原則と従業者の教育(宅建業法15条・15条の2・15条の3・31条・31条の2)。Issue #1516 */
export const gyoumuGensoku7: Question = {
  id: "q860",
  topicId: "q298",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q860 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "業務処理の原則と従業者の教育",
  law: "宅建業法15条・15条の2・15条の3・31条・31条の2",
  scenario:
    "宅地建物取引業者と宅地建物取引士の業務の原則に関して判定せよ。",
  lesson: [
    "業者は信義を旨とし誠実に業務を行い、従業者の教育に努める。宅建士は公正誠実に事務を行い、関連業務の従事者と連携し、信用を害さず、知識の維持向上に努める。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、取引の関係者に対し、信義を旨とし、誠実にその業務を行わなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "業者には信義誠実の義務があるから", correct: true },
        { text: "義務は依頼者に対してだけだから", correct: false },
        { text: "これは努力義務にすぎないから", correct: false },
      ],
      explanation:
        "業者は、取引の関係者に対して、誠実に業務を行います。根拠: 31条1項",
    },
    {
      segments: [
        "宅地建物取引士は、宅地建物取引業に関連する業務に従事する者との連携に努めなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "関連業務の従事者との連携は努力義務だから", correct: true },
        { text: "連携は禁止されているから", correct: false },
        { text: "連携は業者だけの義務だから", correct: false },
      ],
      explanation:
        "宅建士は、関連する業務の人との連携に努めます。根拠: 15条",
    },
    {
      segments: [
        "宅地建物取引士は、取引に係る事務に必要な知識及び能力の維持向上に努めなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "知識と能力の維持向上は努力義務だから", correct: true },
        { text: "維持向上は更新講習だけで足りるから", correct: false },
        { text: "維持向上は業者の責任だから", correct: false },
      ],
      explanation:
        "宅建士は、必要な知識と能力を保ち高めるよう努めます。根拠: 15条の3",
    },
    {
      segments: [
        "宅地建物取引業者は、従業者に対して教育を行うことは、",
        "法律上の定めがないので、任意に行えば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "教育を行うよう努める義務があるから", correct: true },
        { text: "教育は宅建士だけに必要だから", correct: false },
        { text: "教育は保証協会だけが行うから", correct: false },
      ],
      explanation:
        "業者には、従業者への必要な教育に努める義務があります。根拠: 31条の2",
    },
  ],
};
