import type { Question } from "@/types";

/** q529 親権と後見(共同親権の行為・債権の時効)(民法825条・832条・859条の2)。Issue #1096 */
export const shinkenRiekiSouhan4: Question = {
  id: "q529",
  topicId: "q282",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q529 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "親権と後見(共同親権の行為・債権の時効)",
  law: "民法825条・832条・859条の2",
  scenario:
    "未成年者や成年被後見人の財産管理について、次の記述を判定せよ。",
  lesson: [
    "共同親権。父母の一方が共同の名義で子に代わって行為をしたときは、他の一方の意思に反しても効力は妨げられないが、相手方が悪意なら別(825条)。",
    "時効と数人の後見人。親権者と子の間の財産管理の債権は、管理権の消滅から5年で消滅する(832条1項)。成年後見人が数人のとき、第三者の意思表示は一人に対してすれば足りる(859条の2第3項)。",
  ],
  choices: [
    {
      segments: [
        "父母が共同して親権を行う場合において、父母の一方が共同の名義で子に代わって法律行為をしたときは、相手方が善意であれば、他の一方の意思に反していても、その効力は妨げられない。",
      ],
      correct: true,
      reasons: [
        { text: "善意の相手方との行為は、有効だから", correct: true },
        { text: "父母の一方の行為は、常に無効だから", correct: false },
        { text: "他の一方の追認がなければ、効力がないから", correct: false },
      ],
      explanation:
        "その通り(825条)。",
    },
    {
      segments: [
        "親権を行った者とその子との間に財産の管理について生じた債権は、その管理権が消滅した時から5年間行使しないときは、時効によって消滅する(子は成年に達しているものとする)。",
      ],
      correct: true,
      reasons: [
        { text: "管理権の消滅から5年で、時効になるから", correct: true },
        { text: "親子の間の債権は、時効にならないから", correct: false },
        { text: "時効期間は、20年だから", correct: false },
      ],
      explanation:
        "その通り(832条1項)。",
    },
    {
      segments: [
        "成年後見人が数人あるときは、第三者の意思表示は、その一人に対してすれば足りる。",
      ],
      correct: true,
      reasons: [
        { text: "後見人の一人に対する意思表示で足りるから", correct: true },
        { text: "全員に対してしなければ、効力がないから", correct: false },
        { text: "家庭裁判所に対してするから", correct: false },
      ],
      explanation:
        "その通り(859条の2第3項)。",
    },
    {
      segments: [
        "父母の一方が共同の名義で子に代わって法律行為をし、それが他の一方の意思に反することを相手方が知っていた場合でも、",
        "その行為の効力は妨げられない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "悪意の相手方には、有効を主張できないから", correct: true },
        { text: "相手方の認識は、効力に関係がないから", correct: false },
        { text: "共同の名義なら、常に有効だから", correct: false },
      ],
      explanation:
        "誤り。相手方が悪意のときは別です(825条ただし書)。",
    },
  ],
};
