import type { Question } from "@/types";

/** q844 印紙税(印紙税法3条・4条・5条)。Issue #1516 */
export const inshizei8: Question = {
  id: "q844",
  topicId: "q29",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q844 参照",
  },
  lawVersion: {
    revisionId: "342AC0000000023_20260401_507AC0000000052",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "印紙税",
  law: "印紙税法3条・4条・5条",
  scenario:
    "印紙税に関して判定せよ。",
  lesson: [
    "納税義務者は課税文書の作成者。追記も作成とみなす。国等と国等以外の者の共同作成では、国等以外の者が保存する文書は国等が作成したものとみなし非課税(3条〜5条)。",
  ],
  choices: [
    {
      segments: [
        "国と株式会社が共同して作成した不動産の譲渡契約書のうち、株式会社が保存するものには、印紙税が課されない。",
      ],
      correct: true,
      reasons: [
        { text: "国が作成したものとみなされるから", correct: true },
        { text: "会社が保存するものは会社の作成とされるから", correct: false },
        { text: "共同作成の文書は2通とも課税されるから", correct: false },
      ],
      explanation:
        "会社が持つ方は国が作ったとみなされ、非課税です。根拠: 4条5項・5条2号",
    },
    {
      segments: [
        "既に作成した土地の譲渡契約書に、課税事項を追記した場合は、",
        "新たな文書を作っていないので、印紙税が課されることはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "追記した時に新たに作成したとみなされるから", correct: true },
        { text: "追記は口頭の合意と同じ扱いだから", correct: false },
        { text: "印紙税は原本の作成時に一度だけだから", correct: false },
      ],
      explanation:
        "課税事項の追記は、新しい課税文書を作ったとみなされます。根拠: 4条3項",
    },
    {
      segments: [
        "印紙税の納税義務者は、課税文書について、",
        "作成した者ではなく、文書の交付を受けて保存する者である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "納税義務者は課税文書の作成者だから", correct: true },
        { text: "納税義務者は仲介した業者だから", correct: false },
        { text: "納税義務者は登記を申請する者だから", correct: false },
      ],
      explanation:
        "印紙税を納めるのは、課税文書を作った人です。根拠: 3条1項",
    },
    {
      segments: [
        "手形金額の記載のない約束手形に手形金額が補充された場合は、",
        "当初の振出人が、補充の時に手形を作成したものとみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "作成者とみなされるのは補充をした者だから", correct: true },
        { text: "白地の手形を渡した時に作成とみなすから", correct: false },
        { text: "補充は印紙税と関係がないから", correct: false },
      ],
      explanation:
        "補充をした人が、その時に手形を作ったとみなされます。根拠: 4条1項",
    },
  ],
};
