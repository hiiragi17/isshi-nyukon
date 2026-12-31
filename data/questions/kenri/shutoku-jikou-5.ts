import type { Question } from "@/types";

/** q658 取得時効(民法162条・186条・187条)。Issue #1302 */
export const shutokuJikou5: Question = {
  id: "q658",
  topicId: "q66",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q658 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "取得時効",
  law: "民法162条・186条・187条",
  scenario:
    "Bは、A所有の甲土地を占有している。取得時効に関して判定せよ。",
  lesson: [
    "期間。所有の意思で平穏・公然に占有すれば20年、占有開始時に善意無過失なら10年で取得する(162条)。",
    "推定と承継。占有は所有の意思・善意・平穏・公然が推定される。承継人は前の占有を併せて主張できるが瑕疵も引き継ぐ(186条・187条)。",
  ],
  choices: [
    {
      segments: [
        "Bが、所有の意思をもって、平穏かつ公然と甲土地を20年間占有した場合、占有開始時に甲土地が他人の物と知っていても、所有権を取得する。",
      ],
      correct: true,
      reasons: [
        { text: "20年の時効は善意を要件としないから", correct: true },
        { text: "悪意の占有では時効が成立しないから", correct: false },
        { text: "20年でも善意無過失が必要だから", correct: false },
      ],
      explanation:
        "20年の時効は、他人の物と知っていても成立します。根拠: 162条1項",
    },
    {
      segments: [
        "Bが甲土地を占有している場合、占有について、",
        "所有の意思をもって占有していることは、推定されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "占有者は所有の意思で占有すると推定されるから", correct: true },
        { text: "所有の意思はBが常に証明するから", correct: false },
        { text: "推定されるのは公然だけだから", correct: false },
      ],
      explanation:
        "占有者は、所有の意思などがあると推定されます。根拠: 186条1項",
    },
    {
      segments: [
        "Cが、Bから占有を引き継いで甲土地を占有する場合、Cは、",
        "自分の占有に加えてBの占有を併せて主張することは、一切できない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "承継人は前の占有を併せて主張できるから", correct: true },
        { text: "占有は引き継ぐと必ず通算されるから", correct: false },
        { text: "前の占有は書面があるときだけ通算できるから", correct: false },
      ],
      explanation:
        "承継人は、自分だけの占有か、前の占有を併せるかを選べます。根拠: 187条1項",
    },
    {
      segments: [
        "Bが善意無過失で5年間占有した後、甲土地が他人の物と知り、さらに5年間占有した場合、",
        "Bは、10年の取得時効を主張することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "善意無過失は占有の開始の時に判断するから", correct: true },
        { text: "途中で悪意になると20年が必要になるから", correct: false },
        { text: "期間中ずっと善意無過失が必要だから", correct: false },
      ],
      explanation:
        "善意無過失は開始時だけで判断するので、10年で取得できます。根拠: 162条2項",
    },
  ],
};
