import type { Question } from "@/types";

/** q739 相続人の不存在(民法951条〜952条・957条〜959条)。Issue #1408 */
export const souzokuninFusonzai5: Question = {
  id: "q739",
  topicId: "q335",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q739 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相続人の不存在",
  law: "民法951条〜952条・957条〜959条",
  scenario:
    "Aが死亡し、相続人のあることが明らかでない場合に関して判定せよ。",
  lesson: [
    "相続財産は法人となる(951条)。清算人の公告期間は6か月以上(952条2項)。特別縁故者の請求は期間満了後3か月以内(958条の2)。",
  ],
  choices: [
    {
      segments: [
        "相続財産の清算人を選任したときの公告で定める、相続人が権利を主張すべき期間は、6か月を下ることができない。",
      ],
      correct: true,
      reasons: [
        { text: "公告期間は6か月以上だから", correct: true },
        { text: "2か月以上でよいから", correct: false },
        { text: "3か月以上だから", correct: false },
      ],
      explanation:
        "相続人の権利主張の期間は6か月以上です。根拠: 952条2項",
    },
    {
      segments: [
        "清算人が相続債権者と受遺者に請求の申出を求める公告の期間は、相続人の権利主張の公告期間内に満了するものでなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "債権者の公告は相続人の公告期間内に終わる必要があるから", correct: true },
        { text: "相続人の公告の後に始めるから", correct: false },
        { text: "期間の制限は特にないから", correct: false },
      ],
      explanation:
        "申出の期間は2か月以上で、権利主張の公告期間内に終わらせます。根拠: 957条1項",
    },
    {
      segments: [
        "処分されなかった相続財産は、国庫に帰属する。",
      ],
      correct: true,
      reasons: [
        { text: "残った財産は国庫に帰属するから", correct: true },
        { text: "市町村に帰属するから", correct: false },
        { text: "特別縁故者が当然に取得するから", correct: false },
      ],
      explanation:
        "分与もされず残った財産は、国のものになります。根拠: 959条",
    },
    {
      segments: [
        "特別の縁故があった者は、",
        "相続人の権利主張の期間の満了後6か月以内に、分与を請求しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "請求の期間は満了後3か月以内だから", correct: true },
        { text: "期間は1年以内だから", correct: false },
        { text: "期間の制限はないから", correct: false },
      ],
      explanation:
        "分与の請求は、期間の満了後3か月以内にします。根拠: 958条の2第2項",
    },
  ],
};
