import type { Question } from "@/types";

/** q793 宅建業者名簿と変更の届出(宅建業法8条・9条・10条)。Issue #1408 */
export const gyoushaMeibo8: Question = {
  id: "q793",
  topicId: "q74",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q793 参照",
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
  law: "宅建業法8条・9条・10条",
  scenario:
    "宅地建物取引業者名簿と変更の届出に関して判定せよ。",
  lesson: [
    "名簿の登載事項のうち、商号・名称、役員や政令で定める使用人の氏名、事務所の名称と所在地、事務所ごとの専任の宅建士の氏名などが変わったら、30日以内に免許権者へ届け出る(9条)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、事務所の所在地に変更があった場合、30日以内に、その旨を免許権者に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "事務所の所在地は変更の届出事項だから", correct: true },
        { text: "変更の届出は年に1回でよいから", correct: false },
        { text: "事務所の移転は届出が不要だから", correct: false },
      ],
      explanation:
        "事務所の所在地が変わったら、30日以内に届け出ます。根拠: 9条",
    },
    {
      segments: [
        "法人である宅地建物取引業者は、非常勤の役員に変更があった場合にも、30日以内に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "役員の氏名は常勤かどうかを問わず届出事項だから", correct: true },
        { text: "常勤の役員に限るから", correct: false },
        { text: "代表役員に限るから", correct: false },
      ],
      explanation:
        "役員の氏名は、非常勤でも届出事項です。根拠: 4条1項2号・9条",
    },
    {
      segments: [
        "宅地建物取引業者名簿には、",
        "業務停止などの監督処分を受けた年月日や内容は登載されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "65条の処分は名簿の登載事項だから", correct: true },
        { text: "処分の内容は公告されるので登載しないから", correct: false },
        { text: "処分を受けた業者は名簿から削除されるから", correct: false },
      ],
      explanation:
        "指示や業務停止の処分の年月日と内容は、名簿に載ります。根拠: 8条2項4号",
    },
    {
      segments: [
        "国土交通大臣又は都道府県知事は、宅地建物取引業者名簿を一般の閲覧に供しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "名簿は一般の閲覧に供されるから", correct: true },
        { text: "取引の相手方に限って閲覧できるから", correct: false },
        { text: "閲覧には業者の同意が必要だから", correct: false },
      ],
      explanation:
        "業者名簿は、だれでも閲覧できます。根拠: 10条",
    },
  ],
};
