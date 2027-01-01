import type { Question } from "@/types";

/** q731 住宅瑕疵担保履行法(住宅瑕疵担保履行法11条〜13条・15条)。Issue #1408 */
export const kashiTanpoRikou5: Question = {
  id: "q731",
  topicId: "q35",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q731 参照",
  },
  lawVersion: {
    revisionId: "419AC0000000066_20251001_505AC0000000053",
    verifiedAgainst: "2025-10-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-10-01)が基準日と一致しないため checked とする。",
  },
  category: "宅建業法",
  topic: "住宅瑕疵担保履行法",
  law: "住宅瑕疵担保履行法11条〜13条・15条",
  scenario:
    "宅地建物取引業者Aが、自ら売主として、宅建業者でない者に新築住宅を引き渡した場合に関して判定せよ。",
  lesson: [
    "業者は基準日前10年間に引き渡した新築住宅について保証金を供託する(11条1項)。保険契約を締結し、保険証券などを買主に交付(電磁的な提供を含む)した住宅は戸数から除く(11条2項)。",
    "供託と届出をしないと、基準日の翌日から50日を経過した日以後、新たな新築住宅の売買契約を結べない(13条)。",
  ],
  choices: [
    {
      segments: [
        "保証金の額を算定する合計戸数では、床面積の合計が政令で定める面積以下の新築住宅は、2戸をもって1戸とする。",
      ],
      correct: true,
      reasons: [
        { text: "小さい住宅は2戸を1戸と数えるから", correct: true },
        { text: "小さい住宅も1戸を1戸と数えるから", correct: false },
        { text: "小さい住宅は数に入れないから", correct: false },
      ],
      explanation:
        "政令で定める面積以下の住宅は、2戸で1戸と数えます。根拠: 11条3項",
    },
    {
      segments: [
        "Aが保険契約を締結し、買主に保険証券を交付した新築住宅も、",
        "保証金の額の基礎となる合計戸数に含めなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "保険に入った住宅は戸数から除くから", correct: true },
        { text: "保険と供託は両方必要だから", correct: false },
        { text: "保険の住宅は2戸で1戸と数えるから", correct: false },
      ],
      explanation:
        "保険契約をして保険証券を交付した住宅は、戸数から除きます。根拠: 11条2項",
    },
    {
      segments: [
        "Aは、基準日ごとの保証金の供託と保険契約の締結の状況を、",
        "免許権者に届け出る必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "基準日ごとに免許権者へ届け出るから", correct: true },
        { text: "保険法人に届け出ればよいから", correct: false },
        { text: "供託した場合だけ届け出れば足りるから", correct: false },
      ],
      explanation:
        "引き渡した業者は、基準日ごとに免許権者へ届け出ます。根拠: 12条1項",
    },
    {
      segments: [
        "Aは、",
        "新築住宅の売買契約を締結した後、引渡しまでの間に、供託所の所在地などを書面で説明すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "契約を締結するまでに説明するから", correct: true },
        { text: "引渡しの時に説明すればよいから", correct: false },
        { text: "説明は口頭でよいから", correct: false },
      ],
      explanation:
        "供託所の所在地などは、契約を締結するまでに書面を交付して説明します。根拠: 15条1項",
    },
  ],
};
