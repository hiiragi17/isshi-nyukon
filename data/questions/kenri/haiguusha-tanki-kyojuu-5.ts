import type { Question } from "@/types";

/** q738 配偶者短期居住権(民法1037条〜1041条)。Issue #1408 */
export const haiguushaTankiKyojuu5: Question = {
  id: "q738",
  topicId: "q334",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q738 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "配偶者短期居住権",
  law: "民法1037条〜1041条",
  scenario:
    "Aが死亡し、配偶者BがAの建物甲に無償で住んでいた場合に関して判定せよ。",
  lesson: [
    "配偶者を含む共同相続人の間で遺産分割をすべき場合は、帰属確定日か相続開始から6か月の遅い日まで住める(1037条1項1号)。用法に従い善管注意で使う(1038条1項)。",
  ],
  choices: [
    {
      segments: [
        "Bを含む共同相続人の間で甲について遺産の分割をすべき場合、Bは、遺産の分割で甲の帰属が確定した日か相続開始の時から6か月を経過する日の、いずれか遅い日まで無償で使用できる。",
      ],
      correct: true,
      reasons: [
        { text: "遅い方の日まで使えるから", correct: true },
        { text: "早い方の日までだから", correct: false },
        { text: "期間は相続開始から1年だから", correct: false },
      ],
      explanation:
        "2つの日の遅い方まで、無償で使えます。根拠: 1037条1項1号",
    },
    {
      segments: [
        "Bは、甲を取得した者の承諾を得なければ、第三者に甲の使用をさせることができない。",
      ],
      correct: true,
      reasons: [
        { text: "承諾がなければ第三者に使わせられないから", correct: true },
        { text: "短期居住権は自由に貸せるから", correct: false },
        { text: "他の相続人の過半数の同意で足りるから", correct: false },
      ],
      explanation:
        "第三者に使わせるには、取得した者の承諾が必要です。根拠: 1038条2項",
    },
    {
      segments: [
        "Bが配偶者居住権を取得したときは、配偶者短期居住権は消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "配偶者居住権を取得すれば短期居住権は不要だから", correct: true },
        { text: "2つの権利は併存するから", correct: false },
        { text: "短期居住権が優先するから", correct: false },
      ],
      explanation:
        "配偶者居住権を取得すると、短期居住権は消えます。根拠: 1039条",
    },
    {
      segments: [
        "配偶者短期居住権を有するBは、",
        "従前の用法にかかわらず、甲を自由な用途で使用できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "従前の用法に従い善管注意で使うから", correct: true },
        { text: "無償なら注意義務は軽くなるから", correct: false },
        { text: "用法は相続人の同意で自由に変えられるから", correct: false },
      ],
      explanation:
        "従前の用法に従い、善良な管理者の注意で使います。根拠: 1038条1項",
    },
  ],
};
