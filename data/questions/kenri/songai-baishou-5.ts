import type { Question } from "@/types";

/** q628 債務不履行と履行に代わる損害賠償(民法415条・416条・422条)。Issue #1196 */
export const songaiBaishou5: Question = {
  id: "q628",
  topicId: "q332",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q628 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "債務不履行と履行に代わる損害賠償",
  law: "民法415条・416条・422条",
  scenario:
    "債務不履行による損害賠償に関して、次の記述を判定せよ。",
  lesson: [
    "原則。本旨に従った履行がないか不能なら賠償を請求できる。債務者の責めに帰せない事由なら別(415条1項)。",
    "代わる賠償と範囲。不能・明確な履行拒絶・解除などで、履行に代わる賠償を請求できる(2項)。通常損害と、予見すべきであった特別損害が範囲(416条)。全額の賠償を受けたら債務者が代位する(422条)。",
  ],
  choices: [
    {
      segments: [
        "債権者が損害賠償として債権の目的である物の価額の全部の支払を受けたときは、債務者は、その物について当然に債権者に代位する。",
      ],
      correct: true,
      reasons: [
        { text: "全部の賠償を受けると代位が生じるから", correct: true },
        { text: "合意がないと代位しないから", correct: false },
        { text: "債権者の所有のままだから", correct: false },
      ],
      explanation:
        "その通り(422条)。",
    },
    {
      segments: [
        "債務者がその債務の履行を拒絶する意思を明確に表示したが、履行期がまだ来ていない場合、債権者は、",
        "履行に代わる損害賠償を請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "明確な拒絶があれば請求できるから", correct: true },
        { text: "期限前は請求できないから", correct: false },
        { text: "解除しなければ請求できないから", correct: false },
      ],
      explanation:
        "誤り。明確な履行拒絶があれば、履行に代わる賠償を請求できます(415条2項2号)。",
    },
    {
      segments: [
        "特別の事情によって生じた損害について、債権者が賠償を請求できるのは、",
        "当事者がその事情を実際に予見していた場合に限られる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "予見すべきであった場合も請求できるから", correct: true },
        { text: "現実の予見が必要だから", correct: false },
        { text: "通常損害だけが対象だから", correct: false },
      ],
      explanation:
        "誤り。予見すべきであったときも請求できます(416条2項)。",
    },
    {
      segments: [
        "債務の不履行が、債務者の責めに帰することができない事由によるものである場合でも、債権者は、",
        "債務者に対して損害賠償を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "責めに帰せない事由なら賠償請求できないから", correct: true },
        { text: "不履行があれば必ず賠償だから", correct: false },
        { text: "過失がなくても責任を負うから", correct: false },
      ],
      explanation:
        "誤り。契約その他の発生原因と社会通念に照らし、責めに帰せない事由ならできません(415条1項ただし書)。",
    },
  ],
};
