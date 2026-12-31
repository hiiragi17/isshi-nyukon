import type { Question } from "@/types";

/** q575 土地の工作物責任と使用者の求償(民法715条・717条・724条の2)。Issue #1196 */
export const fuhouKoui5: Question = {
  id: "q575",
  topicId: "q59",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q575 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "土地の工作物責任と使用者の求償",
  law: "民法715条・717条・724条の2",
  scenario:
    "不法行為に関して、次の記述を判定せよ。",
  lesson: [
    "工作物責任。土地の工作物の設置や保存の瑕疵で損害が生じたときは、まず占有者が責任を負う。占有者が必要な注意をしていたときは所有者が負う(717条1項)。",
    "時効と求償。人の生命や身体を害する不法行為の損害賠償請求権は、損害と加害者を知った時から5年(724条の2)。使用者から被用者への求償は妨げられない(715条3項)。",
  ],
  choices: [
    {
      segments: [
        "土地の工作物の保存に瑕疵があって他人に損害が生じた場合、占有者が損害の発生を防止するのに必要な注意をしたときは、所有者がその損害を賠償しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "占有者が注意していれば、所有者が負うから", correct: true },
        { text: "占有者が常に負うから", correct: false },
        { text: "誰も負わないから", correct: false },
      ],
      explanation:
        "その通り(717条1項ただし書)。",
    },
    {
      segments: [
        "土地の工作物の占有者が損害の発生を防止するのに必要な注意をしていた場合、所有者は、",
        "自分に過失がないことを証明すれば、責任を免れる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "所有者は過失がなくても責任を負うから", correct: true },
        { text: "所有者は常に無責任だから", correct: false },
        { text: "過失がある場合だけ負うから", correct: false },
      ],
      explanation:
        "誤り。所有者の免責の規定はありません(717条1項)。",
    },
    {
      segments: [
        "人の身体を害する不法行為による損害賠償請求権は、被害者が損害及び加害者を知った時から",
        "3年間行使しないときは、時効によって消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "生命・身体の場合は5年だから", correct: true },
        { text: "10年だから", correct: false },
        { text: "時効にかからないから", correct: false },
      ],
      explanation:
        "誤り。生命・身体の侵害では5年です(724条の2)。",
    },
    {
      segments: [
        "使用者が被用者の行為について被害者に損害を賠償した場合でも、",
        "使用者は、被用者に対して求償することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "求償権の行使は妨げられないから", correct: true },
        { text: "被用者は無責任だから", correct: false },
        { text: "使用者の過失が必ずあるから", correct: false },
      ],
      explanation:
        "誤り。使用者から被用者への求償は妨げられません(715条3項)。",
    },
  ],
};
