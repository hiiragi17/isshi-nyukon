import type { Question } from "@/types";

/** q465 不在者の財産管理・失踪宣告(民法25条・31条・32条)。Issue #1096 */
export const fuzaisha3: Question = {
  id: "q465",
  topicId: "q177",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「今日（12/30、日本時間の24時まで）は、q455〜q459（PR #1114）のあとも、返事を待たずに5問ずつ続けて進めてください。各回とも原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージします。子イシューは #1096 の下に作ってください。24時を過ぎたら新しい5問は始めないでください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q465 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "不在者の財産管理・失踪宣告",
  law: "民法25条・31条・32条",
  scenario:
    "不在者と失踪の宣告について、次の記述を判定せよ。",
  lesson: [
    "財産の管理と死亡の時。不在者が管理人を置かなかったときは、家庭裁判所は、利害関係人か検察官の請求で必要な処分を命じられる(25条1項)。死亡とみなす時は、普通失踪は7年の期間が満了した時、危難失踪はその危難が去った時(31条)。",
    "取消し。生存や、みなした時と異なる時の死亡が証明されたら、家庭裁判所は、本人か利害関係人の請求で宣告を取り消さなければならない。宣告後、取消し前に善意でした行為の効力には影響しない(32条1項)。",
  ],
  choices: [
    {
      segments: [
        "不在者が財産の管理人を置かなかったときは、家庭裁判所は、利害関係人又は検察官の請求により、その財産の管理について必要な処分を命ずることができる。",
      ],
      correct: true,
      reasons: [
        { text: "管理人がいなければ、家庭裁判所が必要な処分を命じられるから", correct: true },
        { text: "不在者の財産には、本人以外は一切手を出せないから", correct: false },
        { text: "処分を命じられるのは、市町村長だから", correct: false },
      ],
      explanation:
        "その通り(25条1項)。",
    },
    {
      segments: [
        "危難に遭遇した者について失踪の宣告がされたときは、その者は、",
        "危難が去った後1年が経過した時に死亡したものとみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "危難失踪では、危難が去った時に死亡とみなすから", correct: true },
        { text: "失踪の宣告を受けた時に死亡とみなすから", correct: false },
        { text: "危難失踪では、死亡とはみなされないから", correct: false },
      ],
      explanation:
        "誤り。危難が去った時です(31条)。",
    },
    {
      segments: [
        "失踪者が生存することの証明があった場合、本人の請求があっても、家庭裁判所は、",
        "失踪の宣告を取り消さないことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "生存の証明と請求があれば、取り消さなければならないから", correct: true },
        { text: "失踪の宣告は、一度されると取り消せないから", correct: false },
        { text: "取消しを請求できるのは、検察官だけだから", correct: false },
      ],
      explanation:
        "誤り。取り消さなければなりません(32条1項)。",
    },
    {
      segments: [
        "失踪の宣告の取消しは、失踪の宣告後その取消し前に",
        "善意でした行為の効力にも影響を及ぼす。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "宣告後、取消し前に善意でした行為の効力には影響しないから", correct: true },
        { text: "取消しは将来に向かってだけ効力があり、財産の返還も不要だから", correct: false },
        { text: "取消し前の行為は、すべて無効になるから", correct: false },
      ],
      explanation:
        "誤り。影響しません(32条1項後段)。",
    },
  ],
};
