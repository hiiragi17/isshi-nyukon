import type { Question } from "@/types";

/** q799 監督処分・罰則(宅建業法66条・67条)。Issue #1408 */
export const kantokuShobun7: Question = {
  id: "q799",
  topicId: "q34",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q799 参照",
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
  law: "宅建業法66条・67条",
  scenario:
    "宅地建物取引業者の免許の取消しに関して判定せよ。",
  lesson: [
    "不正の手段で免許を受けた、情状が特に重い、業務停止処分に違反した、免許を受けてから1年以内に事業を始めない、引き続いて1年以上休止した、などは必ず取り消す(66条1項)。所在を確知できない場合と免許の条件違反は、取り消すことができる(66条2項・67条)。",
  ],
  choices: [
    {
      segments: [
        "免許権者は、業者が業務停止の処分に違反した場合、その免許を取り消さなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "業務停止処分違反は必要的取消事由だから", correct: true },
        { text: "取り消すかどうかは裁量だから", correct: false },
        { text: "指示処分を経なければ取り消せないから", correct: false },
      ],
      explanation:
        "業務停止の処分に違反したら、免許は必ず取り消されます。根拠: 66条1項9号",
    },
    {
      segments: [
        "免許権者は、業者が引き続いて1年以上事業を休止した場合、その免許を取り消さなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "1年以上の休止は必要的取消事由だから", correct: true },
        { text: "6か月の休止で取り消されるから", correct: false },
        { text: "届出をすれば取り消されないから", correct: false },
      ],
      explanation:
        "1年以上続けて休むと、免許は必ず取り消されます。根拠: 66条1項6号",
    },
    {
      segments: [
        "免許権者は、業者の事務所の所在地を確知できないときは、",
        "その事実を公告することなく、直ちに免許を取り消すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "公告をして30日を経過しても申出がないことが必要だから", correct: true },
        { text: "所在不明は取消事由ではないから", correct: false },
        { text: "公告の後7日で取り消せるから", correct: false },
      ],
      explanation:
        "公告をして、30日たっても申出がないときに取り消せます。根拠: 67条1項",
    },
    {
      segments: [
        "免許権者は、業者が免許に付された条件に違反したときは、その免許を取り消すことができる。",
      ],
      correct: true,
      reasons: [
        { text: "条件違反は任意的取消事由だから", correct: true },
        { text: "必ず取り消さなければならないから", correct: false },
        { text: "業務停止しかできないから", correct: false },
      ],
      explanation:
        "条件違反の場合は、取り消すことができます(任意)。根拠: 66条2項",
    },
  ],
};
