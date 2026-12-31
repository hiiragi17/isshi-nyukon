import type { Question } from "@/types";

/** q530 地役権(用水地役権と時効)(民法285条・290条・291条)。Issue #1096 */
export const chiekiken4: Question = {
  id: "q530",
  topicId: "q126",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q530 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "地役権(用水地役権と時効)",
  law: "民法285条・290条・291条",
  scenario:
    "Aが、自分の土地の便益のためにBの土地に地役権を有する場合などについて、次の記述を判定せよ。",
  lesson: [
    "用水地役権。水が不足するときは、各土地の需要に応じて、まず生活用に供し、残りを他の用途に供する(設定行為に別段の定めがあるときを除く。285条1項)。",
    "消滅時効。起算点は、継続的でなく行使される地役権は最後の行使の時、継続的に行使される地役権は行使を妨げる事実が生じた時(291条)。地役権者の権利行使で中断する(290条)。",
  ],
  choices: [
    {
      segments: [
        "用水地役権の承役地において、水が要役地及び承役地の需要に比して不足するときは、設定行為に別段の定めがなければ、その各土地の需要に応じて、まず生活用に供し、残りを他の用途に供する。",
      ],
      correct: true,
      reasons: [
        { text: "需要に応じ、生活用を先にするから", correct: true },
        { text: "要役地の所有者が、常に全部を使えるから", correct: false },
        { text: "承役地の所有者が、常に全部を使えるから", correct: false },
      ],
      explanation:
        "その通り(285条1項)。",
    },
    {
      segments: [
        "継続的でなく行使される地役権の消滅時効の期間は、最後の行使の時から起算する。",
      ],
      correct: true,
      reasons: [
        { text: "最後に行使した時から数えるから", correct: true },
        { text: "設定の時から数えるから", correct: false },
        { text: "地役権は、時効で消滅しないから", correct: false },
      ],
      explanation:
        "その通り(291条)。",
    },
    {
      segments: [
        "承役地の占有者の取得時効による地役権の消滅時効は、地役権者がその権利を行使することによって中断する。",
      ],
      correct: true,
      reasons: [
        { text: "権利の行使で中断するから", correct: true },
        { text: "行使しても、中断しないから", correct: false },
        { text: "裁判上の請求がなければ、中断しないから", correct: false },
      ],
      explanation:
        "その通り(290条)。",
    },
    {
      segments: [
        "同一の承役地について数個の用水地役権を設定したときは、後の地役権者は、",
        "前の地役権者に優先して水を使用することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "後の地役権者は、前の地役権者の使用を妨げられないから", correct: true },
        { text: "後に設定した権利が、優先するから", correct: false },
        { text: "用水地役権は、二重に設定できないから", correct: false },
      ],
      explanation:
        "誤り。後の地役権者は、前の地役権者の水の使用を妨げてはなりません(285条2項)。",
    },
  ],
};
