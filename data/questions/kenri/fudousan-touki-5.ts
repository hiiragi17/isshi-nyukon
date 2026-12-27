import type { Question } from "@/types";

/** q258 表示に関する登記(職権・地目変更・分筆)(○3つ) */
export const fudousanTouki5: Question = {
  id: "q258",
  topicId: "q46",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #864)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにする」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q258",
  },
  lawVersion: {
    revisionId: "416AC0000000123_20260401_506AC0000000030",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "不動産登記法",
  law: "不動産登記法28条・37条・39条",
  scenario: "不動産登記法の表示に関する登記に関する次の記述を判定せよ。",
  lesson: [
    "表示に関する登記は、登記官が職権ですることができる。",
    "地目や地積が変わったときは、1か月以内に変更の登記を申請する。",
    "分筆・合筆の登記は、表題部所有者か所有権の登記名義人だけが申請できる。",
  ],
  choices: [
    {
      segments: [
        "表示に関する登記は、",
        "登記官が、職権ですることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "表示に関する登記は、職権ですることができると定められているから",
          correct: true,
        },
        {
          text: "表示に関する登記は、当事者の申請がなければ一切できないから",
          correct: false,
        },
        {
          text: "職権でできるのは、権利に関する登記だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。申請がなくても、登記官が登記できます(28条)。",
    },
    {
      segments: [
        "土地の地目に変更があったときは、表題部所有者又は所有権の登記名義人は、",
        "変更があった日から1か月以内に、変更の登記を申請しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "地目の変更の登記には、1か月の申請期限があるから",
          correct: true,
        },
        {
          text: "地目の変更は、登記官の職権だけで登記するから",
          correct: false,
        },
        {
          text: "地目の変更の登記の期限は、6か月だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。地積の変更も同じです(37条1項)。",
    },
    {
      segments: [
        "分筆又は合筆の登記は、",
        "表題部所有者又は所有権の登記名義人以外の者は、申請することができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "分筆・合筆の申請ができる者は、限られているから",
          correct: true,
        },
        {
          text: "利害関係人であれば、誰でも申請できるから",
          correct: false,
        },
        {
          text: "抵当権者も、単独で申請できるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。持ち主以外は申請できません(39条1項)。",
    },
    {
      segments: [
        "一筆の土地の一部が別の地目となった場合でも、",
        "登記官は、所有者の申請がなければ、分筆の登記をすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "この場合、登記官は職権で分筆の登記をしなければならないから",
          correct: true,
        },
        {
          text: "分筆の登記は、裁判所の許可がなければできないから",
          correct: false,
        },
        {
          text: "地目が分かれても、一筆のままでよいと定められているから",
          correct: false,
        },
      ],
      explanation:
        "誤り。申請がなくても、登記官が分筆します(39条2項)。",
    },
  ],
};
