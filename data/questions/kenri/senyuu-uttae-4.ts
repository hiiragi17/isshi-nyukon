import type { Question } from "@/types";

/** q622 占有の訴えの提起期間と占有権の消滅(民法199条・201条・203条)。Issue #1196 */
export const senyuuUttae4: Question = {
  id: "q622",
  topicId: "q209",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q622 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "占有の訴えの提起期間と占有権の消滅",
  law: "民法199条・201条・203条",
  scenario:
    "占有の訴えと占有権の消滅に関して、次の記述を判定せよ。",
  lesson: [
    "期間。保持の訴えは妨害の存する間か消滅後1年以内。回収の訴えは奪われた時から1年以内(201条)。工事の場合は、着手から1年経過や完成後は保持の訴えは不可。",
    "保全と消滅。妨害のおそれには保全の訴え(199条)。占有権は占有の意思の放棄や所持の喪失で消えるが、回収の訴えを提起したときは別(203条)。",
  ],
  choices: [
    {
      segments: [
        "占有者が占有物の所持を失った場合でも、占有回収の訴えを提起したときは、占有権は消滅しない。",
      ],
      correct: true,
      reasons: [
        { text: "回収の訴えの提起は消滅の例外だから", correct: true },
        { text: "所持を失えば必ず消えるから", correct: false },
        { text: "勝訴まで消えないから", correct: false },
      ],
      explanation:
        "その通り(203条ただし書)。",
    },
    {
      segments: [
        "占有回収の訴えは、",
        "占有を奪われたことを知った時から1年以内に提起すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "奪われた時から1年以内だから", correct: true },
        { text: "知った時から起算するから", correct: false },
        { text: "2年以内だから", correct: false },
      ],
      explanation:
        "誤り。占有を奪われた時から1年以内です(201条3項)。",
    },
    {
      segments: [
        "工事により占有物に損害を生じた場合の占有保持の訴えは、",
        "工事が完成した後でも、完成の日から1年以内なら提起することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "工事の完成後は提起できないから", correct: true },
        { text: "完成後1年は可能だから", correct: false },
        { text: "着手から3年は可能だから", correct: false },
      ],
      explanation:
        "誤り。着手から1年経過か、工事の完成後は提起できません(201条1項ただし書)。",
    },
    {
      segments: [
        "占有者が占有を妨害されるおそれがあるときは、占有保全の訴えにより、",
        "妨害の予防と、同時に必ず損害賠償の両方を請求しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "予防か損害賠償の担保を請求するから", correct: true },
        { text: "賠償と予防を必ず併せるから", correct: false },
        { text: "担保は請求できないから", correct: false },
      ],
      explanation:
        "誤り。妨害の予防又は損害賠償の担保を請求できます(199条)。",
    },
  ],
};
