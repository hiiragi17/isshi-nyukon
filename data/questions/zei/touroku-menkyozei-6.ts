import type { Question } from "@/types";

/** q769 登録免許税(登録免許税法3条・8条・22条、租税特別措置法74条の2)。Issue #1408 */
export const tourokuMenkyozei6: Question = {
  id: "q769",
  topicId: "q51",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q769 参照",
  },
  lawVersion: {
    revisionId: "342AC0000000035_20260401_507AC0000000052",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は登録免許税法の版。租税特別措置法の版は 332AC0000000026_20260401_508AC0000000012。",
  },
  category: "税・その他",
  topic: "登録免許税",
  law: "登録免許税法3条・8条・22条、租税特別措置法74条の2",
  scenario:
    "登録免許税に関して判定せよ。",
  lesson: [
    "登記を受ける者が納める国税で、原則の納税地は登記所の所在地(8条1項)。住宅用家屋には租税特別措置法の軽減がある。",
  ],
  choices: [
    {
      segments: [
        "登記を受ける者が2人以上あるときは、これらの者は、連帯して登録免許税を納付する義務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "登記を受ける者が複数なら連帯して納めるから", correct: true },
        { text: "持分の割合だけを各自が納めるから", correct: false },
        { text: "代表者1人だけが義務を負うから", correct: false },
      ],
      explanation:
        "複数の者が受ける登記は、連帯納付です。根拠: 登録免許税法3条",
    },
    {
      segments: [
        "不動産の登記の登録免許税の納税地は、原則として、その登記の事務をつかさどる登記所の所在地である。",
      ],
      correct: true,
      reasons: [
        { text: "納税地は登記官署の所在地だから", correct: true },
        { text: "納税者の住所地だから", correct: false },
        { text: "不動産の所在地の市役所だから", correct: false },
      ],
      explanation:
        "原則の納税地は、登記をする官署の所在地です。根拠: 登録免許税法8条1項",
    },
    {
      segments: [
        "登録免許税の額が3万円以下である場合には、印紙を登記の申請書に貼り付けて納付することができる。",
      ],
      correct: true,
      reasons: [
        { text: "少額の場合は印紙で納付できるから", correct: true },
        { text: "常に現金で領収証書を添えるから", correct: false },
        { text: "印紙は一切使えないから", correct: false },
      ],
      explanation:
        "3万円以下の場合などは、印紙で納付できます。根拠: 登録免許税法22条",
    },
    {
      segments: [
        "個人が認定低炭素住宅を新築して自己の居住の用に供し、保存登記の軽減(1,000分の1)を受けるには、適用期間内の新築で、",
        "新築後3年以内に登記を受ければ足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "登記は新築後1年以内に受ける必要があるから", correct: true },
        { text: "登記の時期に制限はないから", correct: false },
        { text: "新築後6か月以内に限られるから", correct: false },
      ],
      explanation:
        "軽減は、新築又は取得の後1年以内の登記に限られます。根拠: 租税特別措置法74条の2第1項",
    },
  ],
};
