import type { Question } from "@/types";

/** q476 占有の訴え(保全の訴え・回収の訴え)(民法199条・200条・201条)。Issue #1096 */
export const senyuuUttae3: Question = {
  id: "q476",
  topicId: "q209",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q476 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "占有の訴え(保全の訴え・回収の訴え)",
  law: "民法199条・200条・201条",
  scenario:
    "占有の訴えについて、次の記述を判定せよ。",
  lesson: [
    "保全の訴え。妨害されるおそれがあるときは、妨害の予防か損害賠償の担保を請求できる(199条)。妨害の危険がある間は提起できる。ただし、工事による損害のおそれの場合は、着手から1年の経過や工事の完成で提起できなくなる(201条2項)。",
    "回収の訴え。占有を奪われたときは、物の返還と損害の賠償を請求できる(200条1項)。侵奪者の特定承継人には提起できないが、承継人が侵奪の事実を知っていたときは提起できる(200条2項)。",
  ],
  choices: [
    {
      segments: [
        "占有者がその占有を妨害されるおそれがあるときは、占有保全の訴えにより、その妨害の予防又は損害賠償の担保を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "おそれの段階でも、予防や担保を請求できるから", correct: true },
        { text: "占有の訴えは、実際に妨害を受けた後でしか起こせないから", correct: false },
        { text: "おそれがあるだけなら、本権を持つ者しか訴えられないから", correct: false },
      ],
      explanation:
        "その通り(199条)。",
    },
    {
      segments: [
        "占有を奪った者の特定承継人が、侵奪の事実を知っていたときは、占有回収の訴えをその承継人に対して提起することができる。",
      ],
      correct: true,
      reasons: [
        { text: "悪意の特定承継人には、回収の訴えを起こせるから", correct: true },
        { text: "特定承継人には、知っていても一切起こせないから", correct: false },
        { text: "回収の訴えは、最初に奪った者にしか起こせないから", correct: false },
      ],
      explanation:
        "その通り(200条2項ただし書)。",
    },
    {
      segments: [
        "占有保全の訴えは、工事により占有物に損害を生ずるおそれがある場合を除き、妨害の危険の存する間は、提起することができる。",
      ],
      correct: true,
      reasons: [
        { text: "危険が続く間は、予防のための訴えを認めるから", correct: true },
        { text: "保全の訴えは、危険が生じた日の当日しか起こせないから", correct: false },
        { text: "保全の訴えは、妨害が終わった後にだけ起こせるから", correct: false },
      ],
      explanation:
        "その通り(201条2項)。",
    },
    {
      segments: [
        "占有者がその占有を奪われたときは、占有回収の訴えにより、",
        "物の返還を請求することはできるが、損害の賠償を請求することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "回収の訴えでは、返還と損害賠償の両方を請求できるから", correct: true },
        { text: "回収の訴えでは、損害賠償だけを請求できるから", correct: false },
        { text: "回収の訴えは、所有者でなければ起こせないから", correct: false },
      ],
      explanation:
        "誤り。損害の賠償も請求できます(200条1項)。",
    },
  ],
};
