import type { Question } from "@/types";

/** q648 宅建業者名簿と変更の届出(宅建業法8条・9条)。Issue #1302 */
export const gyoushaMeibo7: Question = {
  id: "q648",
  topicId: "q74",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q648 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建業者名簿と変更の届出",
  law: "宅建業法8条・9条",
  scenario:
    "宅地建物取引業者名簿と変更の届出に関して、次の記述を判定せよ。",
  lesson: [
    "名簿。大臣と都道府県に名簿を備え、免許証番号と免許年月日、役員の氏名、事務所の名称と所在地、認可や65条の処分などを登載する(8条)。",
    "変更届。商号、役員や政令で定める使用人の氏名、事務所の名称と所在地、専任の宅建士の氏名の変更は30日以内に届け出る(9条)。",
  ],
  choices: [
    {
      segments: [
        "業者は、事務所の所在地に変更があった場合、30日以内に、その旨を免許権者に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "事務所の所在地は届出事項だから", correct: true },
        { text: "90日以内だから", correct: false },
        { text: "届出は不要だから", correct: false },
      ],
      explanation:
        "事務所の場所が変われば、30日以内に届け出ます。根拠: 9条",
    },
    {
      segments: [
        "業者は、役員の氏名に変更があった場合、30日以内に、変更の届出をしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "役員の氏名は届出事項だから", correct: true },
        { text: "代表者だけが対象だから", correct: false },
        { text: "次の更新で足りるから", correct: false },
      ],
      explanation:
        "役員の氏名の変更も、30日以内の届出です。根拠: 9条",
    },
    {
      segments: [
        "業者名簿には、免許証番号及び免許の年月日が登載される。",
      ],
      correct: true,
      reasons: [
        { text: "名簿の登載事項だから", correct: true },
        { text: "免許証にだけ記載されるから", correct: false },
        { text: "官報にだけ掲載されるから", correct: false },
      ],
      explanation:
        "番号と年月日は、名簿に載ります。根拠: 8条2項1号",
    },
    {
      segments: [
        "業者は、専任の宅地建物取引士の氏名に変更があった場合、",
        "宅地建物取引業者名簿の登載事項ではないので、届出は不要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出の対象には専任の宅建士の氏名が含まれるから", correct: true },
        { text: "名簿に載らないから", correct: false },
        { text: "宅建士本人が届けるから", correct: false },
      ],
      explanation:
        "名簿には載りませんが、変更の届出は必要です。根拠: 9条・4条1項5号",
    },
  ],
};
