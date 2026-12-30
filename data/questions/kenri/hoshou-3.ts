import type { Question } from "@/types";

/** q430 保証・連帯保証(民法447条・453条・458条の3)。Issue #848 */
export const hoshou3: Question = {
  id: "q430",
  topicId: "q42",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にしてレビューを通ったらマージまで進めてよい」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q430 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "保証・連帯保証",
  law: "民法447条・453条・458条の3",
  scenario:
    "AのBに対する債権について、Cが保証人となった。次の記述を判定せよ。",
  lesson: [
    "保証の範囲。保証債務は、主たる債務の利息、違約金、損害賠償なども含む。保証債務についてだけの違約金も約定できる(447条)。",
    "検索の抗弁と通知。連帯保証でない保証人が資力と執行の容易さを証明すると、債権者は先に主債務者の財産に執行する。個人の保証人には、期限の利益の喪失を2か月以内に通知する(453条・454条・458条の3)。",
  ],
  choices: [
    {
      segments: [
        "Cの保証債務は、主たる債務に関する利息、違約金、損害賠償その他その債務に従たるすべてのものを包含する。",
      ],
      correct: true,
      reasons: [
        { text: "利息や違約金などの従たるものも、保証の範囲だから", correct: true },
        { text: "保証の範囲は、元本に限られるから", correct: false },
        { text: "利息は、書面に書いた場合にだけ含まれるから", correct: false },
      ],
      explanation:
        "その通り(447条1項)。",
    },
    {
      segments: [
        "Cは、保証債務についてのみ、違約金や損害賠償の額を",
        "Aと約定することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "保証債務についてだけの約定も、できるから", correct: true },
        { text: "約定できるのは、主たる債務者だけだから", correct: false },
        { text: "保証債務に違約金を付けると、保証が無効になるから", correct: false },
      ],
      explanation:
        "誤り。約定できます(447条2項)。",
    },
    {
      segments: [
        "Cが連帯保証人でない場合において、Bに弁済の資力があり、かつ、執行が容易であることをCが証明しても、Aは、",
        "Bの財産より先に、Cの財産に執行することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "証明があれば、先にBの財産に執行するから", correct: true },
        { text: "資力があっても、順序の決まりはないから", correct: false },
        { text: "Bへの催告をすれば、順序は問われないから", correct: false },
      ],
      explanation:
        "誤り。まずBの財産に執行します(453条)。",
    },
    {
      segments: [
        "Cが個人の保証人である場合において、Bが期限の利益を喪失したときは、Aは、その喪失を知った時から",
        "1年以内に、Cにその旨を通知すればよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "通知の期限は、2か月以内だから", correct: true },
        { text: "通知の義務は、法人の保証人にだけあるから", correct: false },
        { text: "個人の保証人には、通知が不要だから", correct: false },
      ],
      explanation:
        "誤り。2か月以内です(458条の3第1項)。",
    },
  ],
};
