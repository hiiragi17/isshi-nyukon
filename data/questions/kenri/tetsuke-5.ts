import type { Question } from "@/types";

/** q662 手付(民法557条)。Issue #1302 */
export const tetsuke5: Question = {
  id: "q662",
  topicId: "q212",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q662 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "手付",
  law: "民法557条",
  scenario:
    "売主Aと買主Bは、土地の売買契約を結び、BはAに手付を交付した。手付に関して判定せよ。",
  lesson: [
    "手付解除。買主は手付を放棄し、売主は倍額を現実に提供して解除できる(557条1項本文)。",
    "期限と賠償。相手方が履行に着手した後は解除できない。手付解除では損害賠償の規定は適用されない(557条1項ただし書・2項)。",
  ],
  choices: [
    {
      segments: [
        "Aが履行に着手する前であれば、Bは、手付を放棄して、契約を解除することができる。",
      ],
      correct: true,
      reasons: [
        { text: "相手が着手する前なら手付放棄で解除できるから", correct: true },
        { text: "解除には相手の同意が必要だから", correct: false },
        { text: "手付の放棄だけでは解除できないから", correct: false },
      ],
      explanation:
        "相手の着手前なら、手付を放棄して解除できます。根拠: 557条1項",
    },
    {
      segments: [
        "Bが履行に着手していても、Aが履行に着手していなければ、Bは、手付を放棄して、契約を解除することができる。",
      ],
      correct: true,
      reasons: [
        { text: "制限されるのは相手方が着手した後だから", correct: true },
        { text: "自分が着手した後は解除できないから", correct: false },
        { text: "どちらかが着手すれば解除できないから", correct: false },
      ],
      explanation:
        "制限は相手の着手だけです。自分の着手は関係ありません。根拠: 557条1項ただし書",
    },
    {
      segments: [
        "Aが手付の倍額を現実に提供して契約を解除した場合、Bは、手付解除を理由とする損害賠償を請求することができない。",
      ],
      correct: true,
      reasons: [
        { text: "手付解除には損害賠償の規定が適用されないから", correct: true },
        { text: "解除には必ず損害賠償が伴うから", correct: false },
        { text: "倍額のほかに損害賠償を払う義務があるから", correct: false },
      ],
      explanation:
        "手付解除では、別に損害賠償は請求できません。根拠: 557条2項",
    },
    {
      segments: [
        "Bが履行に着手した後に、Aが解除しようとする場合、",
        "Aは、手付の倍額を現実に提供すれば、契約を解除することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相手方が着手した後は手付解除できないから", correct: true },
        { text: "倍額を提供すれば時期を問わず解除できるから", correct: false },
        { text: "解除できないのは双方が着手した場合だけだから", correct: false },
      ],
      explanation:
        "相手が着手した後は、倍返しでも解除できません。根拠: 557条1項ただし書",
    },
  ],
};
