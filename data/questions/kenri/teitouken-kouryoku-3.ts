import type { Question } from "@/types";

/** q479 抵当権の効力(物上代位・利息の範囲)(民法372条・304条・375条・378条)。Issue #1096 */
export const teitoukenKouryoku3: Question = {
  id: "q479",
  topicId: "q276",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q479 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "抵当権の効力(物上代位・利息の範囲)",
  law: "民法372条・304条・375条・378条",
  scenario:
    "AがBに対する債務の担保として、不動産にBの抵当権を設定し、同じ不動産にCの後順位の抵当権がある場合について、次の記述を判定せよ。",
  lesson: [
    "物上代位。抵当不動産の売却・賃貸・滅失・損傷で債務者が受ける金銭などにも行使できる。払渡しや引渡しの前に差押えが必要(372条・304条)。",
    "利息などと消滅。後順位の抵当権者などがいる場合、その人たちに優先できる利息は原則として最後の2年分だが、満期後に特別の登記をすれば、それより前の分も登記の時から優先できる。遅延損害金も同様で、利息と通算して2年分まで(375条)。第三者が抵当権者の請求に応じて代価を払えば消滅する(378条)。",
  ],
  choices: [
    {
      segments: [
        "Bは、抵当建物が滅失してAが受けるべき金銭に対しても抵当権を行使することができるが、その払渡しの前に差押えをしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "物上代位には、払渡し前の差押えが必要だから", correct: true },
        { text: "建物が滅失すれば、抵当権の効力は一切残らないから", correct: false },
        { text: "金銭を受け取った後でも、差押えなしで行使できるから", correct: false },
      ],
      explanation:
        "その通り(372条・304条)。",
    },
    {
      segments: [
        "Bが利息のほかに遅延損害金を請求できる場合、Bは、特別の登記がなくても、",
        "利息と通算して2年分を超える部分についても、Cに優先して弁済を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "後順位の抵当権者には、通算2年分しか優先できないから", correct: true },
        { text: "遅延損害金は、誰に対しても一切優先できないから", correct: false },
        { text: "遅延損害金は、全期間分を誰にでも優先できるから", correct: false },
      ],
      explanation:
        "誤り。Cとの関係では、通算2年分までしか優先できません(375条2項)。",
    },
    {
      segments: [
        "抵当不動産の所有権を買い受けた第三者は、",
        "Bの請求がなくても、Bに代価を支払えば、抵当権を消滅させることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "この消滅は、抵当権者の請求に応じて支払う場合だから", correct: true },
        { text: "第三者が代価を払っても、抵当権は絶対に消えないから", correct: false },
        { text: "抵当権は、売買の時に当然に消えるから", correct: false },
      ],
      explanation:
        "誤り。Bの請求に応じる場合です(378条)。",
    },
    {
      segments: [
        "満期となった最後の2年分より前の利息については、満期後に特別の登記をしても、Bは、",
        "Cに優先して弁済を受けることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "特別の登記の時からは、優先できるから", correct: true },
        { text: "利息には、そもそも抵当権が及ばないから", correct: false },
        { text: "登記をすれば、登記の前の順位まで遡るから", correct: false },
      ],
      explanation:
        "誤り。特別の登記の時からは、Cに優先できます(375条1項ただし書)。",
    },
  ],
};
