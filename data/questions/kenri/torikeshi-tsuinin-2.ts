import type { Question } from "@/types";

/** q381 取消しの方法と効果(民法120条2項・121条・123条・126条)。Issue #848 */
export const torikeshiTsuinin2: Question = {
  id: "q381",
  topicId: "q327",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてレビュー通ったらマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q381 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "取消しの方法と効果",
  law: "民法120条2項・121条・123条・126条",
  scenario:
    "Aは、Bにだまされて、自己所有の甲土地をBに売る契約をした(Aに行為能力の制限はない)。",
  lesson: [
    "取消し。詐欺で取り消せるのは、だまされた本人と、その代理人・承継人(120条2項)。相手が決まっていれば、相手への意思表示でする(123条)。取り消すと、はじめから無効だったとみなす(121条)。",
    "期間の制限。取消権は、追認できる時から5年間使わないと時効で消える。行為の時から20年がたっても同じ(126条)。",
  ],
  choices: [
    {
      segments: [
        "Aの取消しは、Bに対する意思表示によってする。",
      ],
      correct: true,
      reasons: [
        { text: "相手方が決まっていれば、相手への意思表示で取り消すから", correct: true },
        { text: "取消しは、裁判を起こさなければできないから", correct: false },
        { text: "取消しは、登記所への届出でするから", correct: false },
      ],
      explanation:
        "その通り。Bに伝えれば足ります(民法123条)。",
    },
    {
      segments: [
        "Aが取り消した場合、売買契約は、",
        "取消しの時から将来に向かって効力を失う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "取り消した行為は、はじめから無効とみなすから", correct: true },
        { text: "取消しをしても、契約は有効なまま残るから", correct: false },
        { text: "効力を失うのは、裁判が確定した時からだから", correct: false },
      ],
      explanation:
        "誤り。はじめから無効だったことになります(民法121条)。",
    },
    {
      segments: [
        "Bも、Aをだましたことを理由として、",
        "この売買契約を取り消すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "詐欺で取り消せるのは、だまされた側だから", correct: true },
        { text: "詐欺をした側だけが、取り消せるから", correct: false },
        { text: "当事者の双方が同意しないと、誰も取り消せないから", correct: false },
      ],
      explanation:
        "誤り。取り消せるのは、だまされた本人とその代理人・承継人です(民法120条2項)。",
    },
    {
      segments: [
        "Aの取消権は、詐欺に気付かないまま契約の時から20年が経過しても、",
        "時効によって消滅することはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "行為の時から20年がたてば、時効で消えるから", correct: true },
        { text: "取消権には、期間の制限が一切ないから", correct: false },
        { text: "取消権は、契約の時から1年で消えるから", correct: false },
      ],
      explanation:
        "誤り。気付いていなくても、行為の時から20年で消えます(民法126条)。",
    },
  ],
};
