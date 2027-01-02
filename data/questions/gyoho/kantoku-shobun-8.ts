import type { Question } from "@/types";

/** q837 監督処分・罰則(宅建業法16条の15・69条・70条・71条の2)。Issue #1516 */
export const kantokuShobun8: Question = {
  id: "q837",
  topicId: "q34",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q837 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "監督処分・罰則",
  law: "宅建業法16条の15・69条・70条・71条の2",
  scenario:
    "宅地建物取引業者に対する監督処分の手続に関して判定せよ。",
  lesson: [
    "処分には聴聞が必要で、審理は公開。業務停止・免許取消しは公告するが指示は公告しない。大臣が消費者との取引の違反で処分するときは内閣総理大臣と協議する(69条〜71条の2)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者に対する指示処分に係る聴聞の期日における審理は、公開により行わなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "聴聞の審理は公開で行うから", correct: true },
        { text: "指示処分の聴聞は非公開だから", correct: false },
        { text: "指示処分には聴聞が不要だから", correct: false },
      ],
      explanation:
        "監督処分の聴聞は、公開で行います。根拠: 69条2項・16条の15第5項",
    },
    {
      segments: [
        "国土交通大臣又は都道府県知事は、宅地建物取引業者に業務の停止の処分をしたときは、その旨を公告しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "業務停止処分は公告するから", correct: true },
        { text: "公告するのは免許取消しだけだから", correct: false },
        { text: "公告は業者自身が行うから", correct: false },
      ],
      explanation:
        "業務停止をしたときは、公告します。根拠: 70条1項",
    },
    {
      segments: [
        "国土交通大臣又は都道府県知事は、宅地建物取引業者に指示処分をしたときも、",
        "その旨を公告しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "指示処分は公告の対象ではないから", correct: true },
        { text: "指示処分の公告は業者が行うから", correct: false },
        { text: "指示処分は官報でなく新聞に載せるから", correct: false },
      ],
      explanation:
        "公告の対象は業務停止や免許取消しで、指示は含まれません。根拠: 70条1項",
    },
    {
      segments: [
        "国土交通大臣は、その免許を受けた業者が、事業としてでなく建物を買う個人との契約で37条の規定に違反した場合に業務停止処分をしようとするときは、あらかじめ、内閣総理大臣に協議しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "消費者との取引の違反では事前の協議が必要だから", correct: true },
        { text: "協議の相手は都道府県知事だから", correct: false },
        { text: "協議は処分の後にすれば足りるから", correct: false },
      ],
      explanation:
        "個人の消費者との取引の違反は、処分の前に内閣総理大臣と協議します。根拠: 71条の2第1項",
    },
  ],
};
