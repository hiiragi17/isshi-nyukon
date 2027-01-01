import type { Question } from "@/types";

/** q761 占有の訴え(民法200条〜202条)。Issue #1408 */
export const senyuuUttae5: Question = {
  id: "q761",
  topicId: "q209",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q761 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "占有の訴え",
  law: "民法200条〜202条",
  scenario:
    "占有の訴えに関して判定せよ。",
  lesson: [
    "占有を奪われたら占有回収の訴え(200条)。本権に関する理由で占有の訴えを裁判できない(202条2項)。工事による損害の保持の訴えには期間の制限がある(201条1項)。",
  ],
  choices: [
    {
      segments: [
        "Aの自転車をBが奪い、その事情を知るCに譲り渡した場合、Aは、Cに対して占有回収の訴えを提起できる。",
      ],
      correct: true,
      reasons: [
        { text: "悪意の特定承継人には提起できるから", correct: true },
        { text: "譲り受けた人には一切提起できないから", correct: false },
        { text: "所有者でなければ提起できないから", correct: false },
      ],
      explanation:
        "侵奪を知っていた特定承継人には、提起できます。根拠: 200条2項",
    },
    {
      segments: [
        "Aの占有する物をBが盗んだ場合、Aは、占有回収の訴えにより、物の返還と損害の賠償を請求できる。",
      ],
      correct: true,
      reasons: [
        { text: "返還と賠償の両方を請求できるから", correct: true },
        { text: "返還だけで賠償は請求できないから", correct: false },
        { text: "賠償は本権の訴えに限られるから", correct: false },
      ],
      explanation:
        "返還と損害賠償を請求できます。根拠: 200条1項",
    },
    {
      segments: [
        "賃借人Aが占有する物を所有者Bが実力で奪った場合、Aの占有回収の訴えについて、裁判所は、Bに所有権があることを理由に裁判することはできない。",
      ],
      correct: true,
      reasons: [
        { text: "占有の訴えは本権の理由で裁判できないから", correct: true },
        { text: "所有者の取り戻しは常に適法だから", correct: false },
        { text: "賃借人は占有の訴えを使えないから", correct: false },
      ],
      explanation:
        "占有の訴えは、本権に関する理由では裁判できません。根拠: 202条2項",
    },
    {
      segments: [
        "工事によりAの占有する土地に損害が生じた場合、Aは、",
        "工事が完成した後でも、妨害が存する間は占有保持の訴えを提起できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "完成の後は提起できなくなるから", correct: true },
        { text: "完成から1年以内なら提起できるから", correct: false },
        { text: "工事には占有の訴えが使えないから", correct: false },
      ],
      explanation:
        "工事の着手から1年を経過し、又は工事が完成すると、提起できません。根拠: 201条1項ただし書",
    },
  ],
};
