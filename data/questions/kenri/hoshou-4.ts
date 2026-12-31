import type { Question } from "@/types";

/** q538 保証(情報提供・数人の保証人)(民法455条〜458条の2)。Issue #1096 */
export const hoshou4: Question = {
  id: "q538",
  topicId: "q42",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q538 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "保証(情報提供・数人の保証人)",
  law: "民法455条〜458条の2",
  scenario:
    "BのAに対する債務をCが保証した場合などについて、次の記述を判定せよ。",
  lesson: [
    "数人の保証人。各別の行為で保証した場合でも、分割債務の規定が適用され、原則として等しい割合(456条・427条)。催告の抗弁をした後に債権者が怠ると、その限度で免責(455条)。",
    "委託を受けた保証人の請求があれば、債権者は、遅滞なく、不履行の有無や残額などの情報を提供する(458条の2)。主たる債務者の相殺権などがあるときは、その限度で履行を拒める(457条3項)。",
  ],
  choices: [
    {
      segments: [
        "数人の保証人がある場合には、各保証人が各別の行為により債務を負担したときであっても、別段の意思表示がなく、連帯の約定などがなければ、等しい割合で義務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "分割債務の規定が適用されるから", correct: true },
        { text: "各自が、当然に全額を負うから", correct: false },
        { text: "最初の保証人だけが負うから", correct: false },
      ],
      explanation:
        "その通り(456条・427条)。",
    },
    {
      segments: [
        "Cが、Bの委託を受けて保証した場合において、Cの請求があったときは、Aは、遅滞なく、Cに対し、主たる債務の不履行の有無などの情報を提供しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "委託を受けた保証人には、情報提供が必要だから", correct: true },
        { text: "債権者には、情報提供の義務がないから", correct: false },
        { text: "主たる債務者の承諾が要るから", correct: false },
      ],
      explanation:
        "その通り(458条の2)。",
    },
    {
      segments: [
        "Cが催告の抗弁をしたのに、AがBへの催告を怠ったためにBから全部の弁済を得られなかったときは、Cは、Aが直ちに催告をすれば弁済を得ることができた限度で、義務を免れる(Cは連帯保証人でないものとする)。",
      ],
      correct: true,
      reasons: [
        { text: "怠りで得られなかった分は、免れるから", correct: true },
        { text: "保証人は、一切免れないから", correct: false },
        { text: "保証債務の全部が、当然に消滅するから", correct: false },
      ],
      explanation:
        "その通り(455条)。",
    },
    {
      segments: [
        "BがAに対して取消権を有する場合でも、",
        "Cは、Bがその債務を免れるべき限度において、Aに対する債務の履行を拒むことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "その限度で、履行を拒めるから", correct: true },
        { text: "取消権は、主たる債務者だけの問題だから", correct: false },
        { text: "保証人は、抗弁を一切使えないから", correct: false },
      ],
      explanation:
        "誤り。Cはその限度で履行を拒むことができます(457条3項)。",
    },
  ],
};
