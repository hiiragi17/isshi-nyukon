import type { Question } from "@/types";

/** q446 制限行為能力者(民法6条・13条・20条・21条)。Issue #848 */
export const seigenKoui3: Question = {
  id: "q446",
  topicId: "q39",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「q445〜q449 は、これまでと同じく原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージしてください。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q446 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "制限行為能力者",
  law: "民法6条・13条・20条・21条",
  scenario:
    "制限行為能力者の法律行為について、次の記述を判定せよ。",
  lesson: [
    "営業の許可と催告。営業を許された未成年者は、その営業に関しては成年者と同じ行為能力をもつ(6条1項)。能力者となった後の本人への催告に期間内の確答がないと、追認とみなす(20条1項)。特別の方式を要する行為は、方式を備えた通知がないと取消しとみなす(20条3項)。",
    "詐術と保佐。能力者と信じさせるため詐術を使うと取り消せない(21条)。保佐人が、被保佐人の利益を害するおそれがないのに同意しないときは、家庭裁判所が代わりの許可を与えられる(13条3項)。",
  ],
  choices: [
    {
      segments: [
        "一種又は数種の営業を許された未成年者は、その営業に関しては、成年者と同一の行為能力を有する。",
      ],
      correct: true,
      reasons: [
        { text: "許された営業では、成年者と同じ行為能力をもつから", correct: true },
        { text: "営業の許可があっても、個々の取引に同意が必要だから", correct: false },
        { text: "未成年者は、営業を許されることがないから", correct: false },
      ],
      explanation:
        "その通り(6条1項)。",
    },
    {
      segments: [
        "制限行為能力者の相手方が、その者が行為能力者となった後に、特別の方式を要しない行為について、1か月以上の期間を定めて追認するかどうかの確答を催告し、期間内に確答がないときは、その行為を追認したものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "能力者になった本人が確答しないと、追認とみなすから", correct: true },
        { text: "確答がないときは、取り消したものとみなすから", correct: false },
        { text: "催告できる期間は、1週間以内だから", correct: false },
      ],
      explanation:
        "その通り(20条1項)。特別の方式を要する行為は別です(20条3項)。",
    },
    {
      segments: [
        "制限行為能力者が、行為能力者であることを信じさせるため詐術を用いたときは、その行為を取り消すことができない。",
      ],
      correct: true,
      reasons: [
        { text: "詐術を用いた者は、取り消せないから", correct: true },
        { text: "詐術を用いても、常に取り消せるから", correct: false },
        { text: "取り消せなくなるのは、成年被後見人が詐術を用いた場合だけだから", correct: false },
      ],
      explanation:
        "その通り(21条)。",
    },
    {
      segments: [
        "保佐人の同意が必要な行為で、被保佐人の利益を害するおそれがないのに保佐人が同意しない場合でも、",
        "家庭裁判所は、保佐人の同意に代わる許可を与えることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "請求があれば、家庭裁判所が代わりの許可を与えられるから", correct: true },
        { text: "保佐人の同意には、代わりの手段がないから", correct: false },
        { text: "同意に代わる許可は、後見人が与えるから", correct: false },
      ],
      explanation:
        "誤り。与えられます(13条3項)。",
    },
  ],
};
