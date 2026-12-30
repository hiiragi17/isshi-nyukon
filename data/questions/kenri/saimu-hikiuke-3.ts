import type { Question } from "@/types";

/** q468 債務引受(抗弁・取消権・保証の移転)(民法471条・472条・472条の2・472条の4)。Issue #1096 */
export const saimuHikiuke3: Question = {
  id: "q468",
  topicId: "q206",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「今日（12/30、日本時間の24時まで）は、q455〜q459（PR #1114）のあとも、返事を待たずに5問ずつ続けて進めてください。各回とも原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージします。子イシューは #1096 の下に作ってください。24時を過ぎたら新しい5問は始めないでください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q468 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "債務引受(抗弁・取消権・保証の移転)",
  law: "民法471条・472条・472条の2・472条の4",
  scenario:
    "AがBに対して債権を有し、Cがその債務を引き受ける場合について、次の記述を判定せよ。",
  lesson: [
    "成立と抗弁。免責的債務引受は、BとCが契約し、AがCに承諾する方法でもできる(472条3項)。引受人は、引受けの効力が生じた時に債務者が主張できた抗弁で対抗できる(471条1項・472条の2第1項)。",
    "取消権と保証。併存的引受では、Bが取消権・解除権を持つとき、Cはその行使でBが免れる限度で履行を拒める(471条2項)。免責的引受で保証を移すには、保証人の書面(電磁的記録を含む)の承諾が必要(472条の4第3項〜5項)。",
  ],
  choices: [
    {
      segments: [
        "免責的債務引受は、BとCが契約をし、AがCに対して承諾をすることによってもすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "BC間の契約とAの承諾でも、免責的債務引受ができるから", correct: true },
        { text: "免責的債務引受は、AとBの契約でしかできないから", correct: false },
        { text: "Aの承諾がなくても、BとCの契約だけで効力が生ずるから", correct: false },
      ],
      explanation:
        "その通り(472条3項)。",
    },
    {
      segments: [
        "免責的債務引受をしたCは、その効力が生じた時にBが主張することができた抗弁をもって、Aに対抗することができる。",
      ],
      correct: true,
      reasons: [
        { text: "引受人は、効力発生時の債務者の抗弁を主張できるから", correct: true },
        { text: "免責的引受けでは、債務者の抗弁はすべて消えるから", correct: false },
        { text: "抗弁を主張できるのは、債務者Bだけだから", correct: false },
      ],
      explanation:
        "その通り(472条の2第1項)。",
    },
    {
      segments: [
        "Aが、Bの債務の保証をしたDの保証を、免責的債務引受をしたCの債務に移すには、Dの書面(内容を記録した電磁的記録を含む)による承諾が必要である。",
      ],
      correct: true,
      reasons: [
        { text: "保証の移転には、保証人の書面の承諾が必要だから", correct: true },
        { text: "保証は、保証人の承諾がなくても当然に移るから", correct: false },
        { text: "保証人の承諾は、口頭で足りるから", correct: false },
      ],
      explanation:
        "その通り(472条の4第3項〜5項)。",
    },
    {
      segments: [
        "Cが併存的債務引受をした場合において、BがAに対して取消権を有するときでも、Cは、",
        "Aに対して債務の履行を拒むことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "Bが取消しで免れる限度で、Cは履行を拒めるから", correct: true },
        { text: "併存的引受けをすると、債務者の事情は一切関係なくなるから", correct: false },
        { text: "Cは、Bに代わって取消権を行使できるから", correct: false },
      ],
      explanation:
        "誤り。拒めます(471条2項)。",
    },
  ],
};
