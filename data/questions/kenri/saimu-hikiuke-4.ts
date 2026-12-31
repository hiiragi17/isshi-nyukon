import type { Question } from "@/types";

/** q544 債務引受(取消権と担保の移転)(民法470条・472条の2・472条の4)。Issue #1096 */
export const saimuHikiuke4: Question = {
  id: "q544",
  topicId: "q206",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q544 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "債務引受(取消権と担保の移転)",
  law: "民法470条・472条の2・472条の4",
  scenario:
    "BのAに対する債務を、Cが引き受ける場合について、次の記述を判定せよ。",
  lesson: [
    "併存的引受。債務者と引受人の契約による併存的引受は、第三者のためにする契約の規定に従う(470条4項)。",
    "免責的引受。債務者に取消権や解除権があるときは、引受人は、免責がなければ債務者が免れた限度で履行を拒める(472条の2第2項)。担保権の移転は、あらかじめ又は同時に引受人への意思表示でする(472条の4第2項)。",
  ],
  choices: [
    {
      segments: [
        "BとCの契約によってする併存的債務引受は、第三者のためにする契約に関する規定に従う。",
      ],
      correct: true,
      reasons: [
        { text: "第三者のためにする契約の規定に従うから", correct: true },
        { text: "委任の規定に従うから", correct: false },
        { text: "保証の規定に従うから", correct: false },
      ],
      explanation:
        "その通り(470条4項)。",
    },
    {
      segments: [
        "免責的債務引受の引受人Cは、BがAに対して取消権を有するときでも、",
        "その行使によってBが債務を免れるべき限度において、Aに対して債務の履行を拒むことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "その限度で履行を拒めるから", correct: true },
        { text: "取消権は債務者だけの権利だから", correct: false },
        { text: "引受人は抗弁を一切使えないから", correct: false },
      ],
      explanation:
        "誤り。免責がなければBが免れた限度で、Cは履行を拒むことができます(472条の2第2項)。",
    },
    {
      segments: [
        "免責的債務引受で担保権を引受人の債務に移す場合、その意思表示は、",
        "引受の後であれば、いつでも引受人に対してすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "あらかじめ又は同時にする必要があるから", correct: true },
        { text: "担保権は当然に移るから", correct: false },
        { text: "裁判所にするから", correct: false },
      ],
      explanation:
        "誤り。あらかじめ又は同時に引受人に対する意思表示でします(472条の4第2項)。",
    },
    {
      segments: [
        "BとCの契約による併存的債務引受は、",
        "Aの承諾がなくても、BとCの合意の時に効力を生ずる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債権者の承諾の時に効力が生ずるから", correct: true },
        { text: "債権者は関係がないから", correct: false },
        { text: "登記の時に効力が生ずるから", correct: false },
      ],
      explanation:
        "誤り。Aが引受人となる者に対して承諾をした時に効力が生じます(470条3項)。",
    },
  ],
};
