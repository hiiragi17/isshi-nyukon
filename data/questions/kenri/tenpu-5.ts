import type { Question } from "@/types";

/** q762 付合と加工(民法242条〜246条)。Issue #1408 */
export const tenpu5: Question = {
  id: "q762",
  topicId: "q281",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q762 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "付合と加工",
  law: "民法242条〜246条",
  scenario:
    "付合、混和、加工に関して判定せよ。",
  lesson: [
    "不動産に付合した物は不動産の所有者のもの。ただし権原で附属させた人の権利は妨げない(242条)。加工物は原則として材料の所有者のもの(246条1項)。",
  ],
  choices: [
    {
      segments: [
        "Aが権原により他人の土地に自分の苗木を附属させ、苗木が独立性を保っている場合、Aの苗木の所有権は妨げられない。",
      ],
      correct: true,
      reasons: [
        { text: "権原で附属させた人の権利は残るから", correct: true },
        { text: "植えた木は必ず土地所有者のものになるから", correct: false },
        { text: "登記がなければ誰でも所有できるから", correct: false },
      ],
      explanation:
        "権原で附属させた物の権利は、妨げられません。根拠: 242条ただし書",
    },
    {
      segments: [
        "AがBの材料だけに工作を加えた場合、工作で生じた価格が材料の価格を",
        "少しでも超えれば、加工物の所有権はAに帰属する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "著しく超える場合に限り加工者が取得するから", correct: true },
        { text: "加工者が常に取得するから", correct: false },
        { text: "超える額にかかわらず材料の所有者のものだから", correct: false },
      ],
      explanation:
        "加工者が取得するのは、工作の価格が材料の価格を著しく超えるときです。根拠: 246条1項",
    },
    {
      segments: [
        "所有者の異なる穀物が混ざって識別できなくなった場合、",
        "混和物は、常に混ぜた者の所有となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "混和には動産の付合の規定を準用するから", correct: true },
        { text: "混ざった物は国庫に帰属するから", correct: false },
        { text: "先に持っていた者の所有になるから", correct: false },
      ],
      explanation:
        "混和は付合の規定を準用し、主従や価格の割合で決まります。根拠: 245条・243条・244条",
    },
    {
      segments: [
        "所有者の異なる動産が付合した場合で、損傷せずに分離することはできるが、分離に過分の費用がかかるときは、",
        "合成物の所有権が主たる動産の所有者に帰属することはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "過分の費用がかかる場合も同じ扱いだから", correct: true },
        { text: "損傷がなければ常に分離を請求できるから", correct: false },
        { text: "費用は裁判所が負担するから", correct: false },
      ],
      explanation:
        "分離に過分の費用がかかるときも、主たる動産の所有者に帰属します(主従の区別がある場合)。根拠: 243条後段",
    },
  ],
};
