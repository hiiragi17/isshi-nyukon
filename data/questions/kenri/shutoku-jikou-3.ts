import type { Question } from "@/types";

/** q455 取得時効(民法144条・164条・186条)。Issue #1096 */
export const shutokuJikou3: Question = {
  id: "q455",
  topicId: "q66",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「一肢入魂の次の5問 q455〜q459 を進めてください。原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージしてください。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q455 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "取得時効",
  law: "民法144条・164条・186条",
  scenario:
    "取得時効について、次の記述を判定せよ。",
  lesson: [
    "効力と中断。時効の効力は起算日にさかのぼる(144条)。占有者が任意に占有を中止したとき、又は他人に占有を奪われたときは、取得時効は中断する(164条)。",
    "推定。占有者は、所有の意思をもって、善意で、平穏に、公然と占有するものと推定する(186条1項)。無過失は推定の中に入っていない。前後の両時点の占有の証拠があれば、その間の占有の継続が推定される(2項)。",
  ],
  choices: [
    {
      segments: [
        "取得時効の効力は、その起算日にさかのぼる。",
      ],
      correct: true,
      reasons: [
        { text: "時効の効力は、起算日にさかのぼるから", correct: true },
        { text: "時効の効力は、援用した日から将来に向かって生じるから", correct: false },
        { text: "時効の効力は、期間が満了した日から生じるから", correct: false },
      ],
      explanation:
        "その通り(144条)。",
    },
    {
      segments: [
        "民法186条1項により、占有者は、所有の意思、善意、平穏及び公然に加えて、",
        "過失がないことも推定される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "無過失は、186条1項の推定に含まれないから", correct: true },
        { text: "占有者には、どの事実も推定されないから", correct: false },
        { text: "無過失は、占有の開始から10年が過ぎると推定されるから", correct: false },
      ],
      explanation:
        "誤り。無過失は推定されません(186条1項)。",
    },
    {
      segments: [
        "前後の両時点において占有をした証拠があっても、",
        "その間の占有の継続は、占有者が日ごとに立証しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "両時点の証拠があれば、間の継続は推定されるから", correct: true },
        { text: "占有の継続は、時効の要件ではないから", correct: false },
        { text: "間の継続は、相手方が同意した場合にだけ認められるから", correct: false },
      ],
      explanation:
        "誤り。継続が推定されます(186条2項)。",
    },
    {
      segments: [
        "占有者が任意に占有を中止した場合でも、",
        "取得時効は中断せず、それまでの占有期間は引き続き算入される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "任意に占有を中止すると、取得時効は中断するから", correct: true },
        { text: "中断するのは、裁判上の請求があったときだけだから", correct: false },
        { text: "占有を中止しても、時効はそのまま完成するから", correct: false },
      ],
      explanation:
        "誤り。中断します(164条)。",
    },
  ],
};
