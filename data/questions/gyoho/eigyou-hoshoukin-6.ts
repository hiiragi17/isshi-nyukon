import type { Question } from "@/types";

/** q730 営業保証金(宅建業法25条〜29条)。Issue #1408 */
export const eigyouHoshoukin6: Question = {
  id: "q730",
  topicId: "q31",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q730 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "営業保証金",
  law: "宅建業法25条〜29条",
  scenario:
    "宅地建物取引業者A(甲県知事免許)の営業保証金に関して判定せよ。",
  lesson: [
    "営業保証金は主たる事務所の最寄りの供託所に供託し(25条1項)、届出の後でなければ事業を始められない(25条5項)。",
    "還付を受ける権利があるのは、宅建業に関し取引をした者で、宅建業者を除く(27条1項)。",
  ],
  choices: [
    {
      segments: [
        "Aが事業の開始後に新たに事務所を設置したときは、その事務所について政令で定める額の営業保証金を供託しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "新しい事務所の分を追加で供託するから", correct: true },
        { text: "追加の供託は次の免許更新まででよいから", correct: false },
        { text: "主たる事務所の分でまかなえるから", correct: false },
      ],
      explanation:
        "事業開始後に事務所を増やしたら、その分を供託します。根拠: 26条1項",
    },
    {
      segments: [
        "Aと宅建業に関し取引をした宅建業者は、",
        "その取引により生じた債権について、営業保証金から弁済を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "宅建業者は弁済を受ける権利者から除かれるから", correct: true },
        { text: "業者も一般の人も同じ扱いだから", correct: false },
        { text: "業者は届出をすれば受けられるから", correct: false },
      ],
      explanation:
        "営業保証金から弁済を受けられる人に、宅建業者は含まれません。根拠: 27条1項",
    },
    {
      segments: [
        "Aが事業の開始後に新たに事務所を設置して営業保証金を供託した場合、",
        "その旨を届け出る前でも、その事務所で事業を開始できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "新しい事務所も届出の後でなければ事業を始められないから", correct: true },
        { text: "供託さえすれば事業を始められるから", correct: false },
        { text: "届出は1か月以内にすればよいから", correct: false },
      ],
      explanation:
        "追加の事務所にも25条5項が準用され、届出の後でなければ事業を始められません。根拠: 26条2項",
    },
    {
      segments: [
        "Aが金銭と有価証券で供託している場合に、主たる事務所の移転で最寄りの供託所が変わったときは、",
        "保管替えを請求しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "保管替えを請求できるのは金銭だけで供託している場合だから", correct: true },
        { text: "有価証券があっても保管替えを請求するから", correct: false },
        { text: "移転しても元の供託所のままでよいから", correct: false },
      ],
      explanation:
        "金銭だけの場合が保管替えです。それ以外は、移転後の供託所に新たに供託します。根拠: 29条1項",
    },
  ],
};
