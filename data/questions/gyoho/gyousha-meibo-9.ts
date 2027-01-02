import type { Question } from "@/types";

/** q843 宅建業者名簿と変更の届出(宅建業法8条・10条・施行規則5条)。Issue #1516 */
export const gyoushaMeibo9: Question = {
  id: "q843",
  topicId: "q74",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q843 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "宅建業者名簿と変更の届出",
  law: "宅建業法8条・10条・施行規則5条",
  scenario:
    "宅地建物取引業者名簿に関して判定せよ。",
  lesson: [
    "大臣と知事は名簿を備え、指示や業務停止の処分の年月日と内容も登載する。閲覧所を設けて一般の閲覧に供する(8条・10条・規則5条)。",
  ],
  choices: [
    {
      segments: [
        "都道府県知事が備える宅地建物取引業者名簿には、国土交通大臣の免許を受けた業者で当該都道府県内に主たる事務所を有するものに関する事項も登載される。",
      ],
      correct: true,
      reasons: [
        { text: "知事の名簿には県内に本店のある大臣免許業者も載るから", correct: true },
        { text: "大臣免許業者は大臣の名簿だけに載るから", correct: false },
        { text: "支店がある都道府県すべての名簿に本店扱いで載るから", correct: false },
      ],
      explanation:
        "県内に主たる事務所がある大臣免許の業者も、知事の名簿に載ります。根拠: 8条2項",
    },
    {
      segments: [
        "宅地建物取引業者が指示処分を受けたことがあるときは、当該処分の年月日及び内容が宅地建物取引業者名簿に登載される。",
      ],
      correct: true,
      reasons: [
        { text: "65条の処分の年月日と内容は登載事項だから", correct: true },
        { text: "載るのは免許取消しだけだから", correct: false },
        { text: "指示処分は本人にしか知らされないから", correct: false },
      ],
      explanation:
        "指示や業務停止の処分は、日付と内容が名簿に載ります。根拠: 8条2項4号",
    },
    {
      segments: [
        "国土交通大臣又は都道府県知事は、業者名簿の閲覧所を設けたときは、閲覧規則を定めるとともに、閲覧所の場所及び閲覧規則を告示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "閲覧所の場所と規則は告示するから", correct: true },
        { text: "告示は閲覧の請求があった時だけするから", correct: false },
        { text: "閲覧規則は業者ごとに定めるから", correct: false },
      ],
      explanation:
        "閲覧所を設けたら、規則を定めて場所と規則を告示します。根拠: 規則5条2項",
    },
    {
      segments: [
        "宅地建物取引業者名簿は、",
        "宅地建物取引業者に限り、閲覧することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "名簿は一般の閲覧に供されるから", correct: true },
        { text: "閲覧できるのは取引の当事者だけだから", correct: false },
        { text: "閲覧には裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "名簿は、誰でも閲覧できるようにされています。根拠: 10条1項",
    },
  ],
};
