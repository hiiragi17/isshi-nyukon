import type { Question } from "@/types";

/** q373 買戻しの実行と期間(民法580条・582条・583条)。Issue #848 */
export const kaimodoshi2: Question = {
  id: "q373",
  topicId: "q274",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q373 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "買戻しの実行と期間",
  law: "民法580条・582条・583条",
  scenario:
    "Aは、自分の土地をBに売り、同時に買戻しの特約をした。",
  lesson: [
    "期間と実行。期間を定めなければ、5年以内に買い戻す(580条3項)。期間内に代金と契約の費用を提供しなければ買い戻せない(583条1項)。",
    "費用と代位。買主が出した費用は、196条に従って返す(583条2項)。売主の債権者が代わって買い戻そうとするとき、買主は、裁判所が選任した鑑定人の評価に従い、現在の価額から売主が返すべき金額を引いた残額まで売主の債務を弁済し、余りがあれば売主に返して、買戻権を消せる(582条)。",
  ],
  choices: [
    {
      segments: [
        "Aは、定められた期間内に代金及び契約の費用を提供しなければ、買戻しをすることができない。",
      ],
      correct: true,
      reasons: [
        { text: "期間内の代金と費用の提供が、買戻しの条件だから", correct: true },
        { text: "意思を伝えるだけで、支払の提供は要らないから", correct: false },
        { text: "代金は、買戻しの後に分割で払えばよいから", correct: false },
      ],
      explanation:
        "その通り。期間内にお金を用意して示します(民法583条1項)。",
    },
    {
      segments: [
        "買戻しについて期間を定めなかったときは、",
        "Aは、10年以内に買戻しをしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期間の定めがないときは、5年以内だから", correct: true },
        { text: "期間の定めがなければ、いつまででも買い戻せるから", correct: false },
        { text: "期間の定めがないと、買戻しの特約は無効だから", correct: false },
      ],
      explanation:
        "誤り。定めがなければ5年以内です(民法580条3項)。",
    },
    {
      segments: [
        "Bが土地について費用を支出したときは、Aは、占有者の費用償還に関する規定に従い、その償還をしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "買主が出した費用は、196条に従って償還するから", correct: true },
        { text: "買主が出した費用は、一切返さなくてよいから", correct: false },
        { text: "費用は、金額にかかわらず代金と相殺されたとみなすから", correct: false },
      ],
      explanation:
        "その通り。必要費などを返します(民法583条2項)。",
    },
    {
      segments: [
        "Aの債権者がAに代わって買戻しをしようとするときは、Bは、裁判所において選任した鑑定人の評価に従い、不動産の現在の価額からAが返還すべき金額を控除した残額に達するまでAの債務を弁済し、なお残余があるときはこれをAに返還して、買戻権を消滅させることができる。",
      ],
      correct: true,
      reasons: [
        { text: "買主は、裁判所が選任した鑑定人の評価で、現在の価額から売主が返すべき金額を引いた残額まで弁済し、余りを返せば買戻権を消せるから", correct: true },
        { text: "売主の債権者は、買戻権を代わりに行使できないから", correct: false },
        { text: "買主には、買戻権を消す手段がないから", correct: false },
      ],
      explanation:
        "その通り。買主は土地を手元に残せます(民法582条)。",
    },
  ],
};
