import type { Question } from "@/types";

/** q489 占有者の費用の償還(民法196条)。Issue #1096 */
export const senyuuKajitsu3: Question = {
  id: "q489",
  topicId: "q331",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q489 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "占有者の費用の償還",
  law: "民法196条",
  scenario:
    "Aが占有しているB所有の甲建物を、Bに返還する場合について、次の記述を判定せよ。",
  lesson: [
    "必要費。保存のための必要費は、返還の際に回復者に償還させることができる。ただし、占有者が果実を取得したときは、通常の必要費は占有者が負担する(196条1項)。",
    "有益費。改良の有益費は、価格の増加が現存する場合に限り、回復者の選択で支出額か増価額を償還させる。悪意の占有者には、裁判所が期限を許与できる(196条2項)。",
  ],
  choices: [
    {
      segments: [
        "Aは、甲建物の保存のために支出した必要費を、Bから償還させることができる。ただし、Aが果実を取得したときは、通常の必要費はAの負担となる。",
      ],
      correct: true,
      reasons: [
        { text: "果実を得た占有者は、通常の必要費を負うから", correct: true },
        { text: "必要費は、善意の占有者しか請求できないから", correct: false },
        { text: "必要費は、常に占有者の負担となるから", correct: false },
      ],
      explanation:
        "その通り(196条1項)。",
    },
    {
      segments: [
        "Aが甲建物の改良のために有益費を支出した場合、",
        "価格の増加が現存していなくても、Bはその支出額を償還しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "有益費は、価格の増加が現存する場合に限るから", correct: true },
        { text: "有益費は、どんな場合も償還されないから", correct: false },
        { text: "有益費は、必要費と同じに扱うから", correct: false },
      ],
      explanation:
        "誤り。増加の現存が必要です(196条2項)。",
    },
    {
      segments: [
        "有益費の償還について、支出した金額か増価額のいずれによるかは、",
        "占有者Aが選択する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "支出額か増価額かは、回復者が選ぶから", correct: true },
        { text: "常に、支出した金額によると決まっているから", correct: false },
        { text: "常に、裁判所が金額を定めるから", correct: false },
      ],
      explanation:
        "誤り。回復者Bが選びます(196条2項)。",
    },
    {
      segments: [
        "Aが悪意の占有者である場合、",
        "裁判所は、Bの請求があっても、有益費の償還について期限を許与することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "悪意の占有者には、期限を許与できるから", correct: true },
        { text: "悪意の占有者は、有益費を請求できないから", correct: false },
        { text: "期限の許与は、善意の占有者にだけできるから", correct: false },
      ],
      explanation:
        "誤り。相当の期限を許与できます(196条2項ただし書)。",
    },
  ],
};
