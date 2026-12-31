import type { Question } from "@/types";

/** q512 賃貸借(修繕・費用・転貸借)(民法606条・608条・613条・616条の2)。Issue #1096 */
export const chintaishaku4: Question = {
  id: "q512",
  topicId: "q43",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q512 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "賃貸借(修繕・費用・転貸借)",
  law: "民法606条・608条・613条・616条の2",
  scenario:
    "建物の賃貸人をA、賃借人をBとする賃貸借について、次の記述を判定せよ。",
  lesson: [
    "修繕と費用。賃貸人が保存に必要な行為をするときは、賃借人は拒めない(606条2項)。必要費は直ちに、有益費は終了の時に償還を請求する(608条)。",
    "転貸と滅失。適法な転貸借では、転借人は、賃貸人に直接義務を負う(613条1項)。賃借物の全部が使用収益できなくなれば、賃貸借は終了する(616条の2)。",
  ],
  choices: [
    {
      segments: [
        "Aが賃貸物の保存に必要な行為をしようとするときは、Bは、これを拒むことができない。",
      ],
      correct: true,
      reasons: [
        { text: "保存に必要な行為は、拒めないから", correct: true },
        { text: "Bが承諾しなければ、できないから", correct: false },
        { text: "Aは、Bが退去するまで何もできないから", correct: false },
      ],
      explanation:
        "その通り(606条2項)。",
    },
    {
      segments: [
        "Bが、建物についてAの負担に属する必要費を支出したときは、Aに対し、直ちにその償還を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "必要費は、直ちに請求できるから", correct: true },
        { text: "必要費は、契約の終了まで請求できないから", correct: false },
        { text: "必要費は、Bが負担するから", correct: false },
      ],
      explanation:
        "その通り(608条1項)。",
    },
    {
      segments: [
        "BがAの承諾を得てCに適法に転貸したときは、Cは、Aに対して、AとBの間の賃貸借に基づくBの債務の範囲を限度として、転貸借に基づく債務を直接履行する義務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "適法な転借人は、賃貸人に直接義務を負うから", correct: true },
        { text: "転借人は、賃貸人に何の義務も負わないから", correct: false },
        { text: "転借人は、Bの債務の範囲を超えて義務を負うから", correct: false },
      ],
      explanation:
        "その通り(613条1項)。",
    },
    {
      segments: [
        "建物の全部が滅失して使用及び収益をすることができなくなった場合でも、",
        "賃貸借は、当事者が解除の意思表示をするまで終了しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "全部の滅失で、当然に終了するから", correct: true },
        { text: "滅失しても、賃料の支払は続くから", correct: false },
        { text: "全部の滅失は、減額の事由にすぎないから", correct: false },
      ],
      explanation:
        "誤り。当然に終了します(616条の2)。",
    },
  ],
};
