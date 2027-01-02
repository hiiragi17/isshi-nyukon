import type { Question } from "@/types";

/** q798 住宅瑕疵担保履行法(住宅瑕疵担保履行法11条〜15条)。Issue #1408 */
export const kashiTanpoRikou6: Question = {
  id: "q798",
  topicId: "q35",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q798 参照",
  },
  lawVersion: {
    revisionId: "419AC0000000066_20251001_505AC0000000053",
    verifiedAgainst: "2025-10-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日が基準日と一致しない法令があるため checked とする。",
  },
  category: "宅建業法",
  topic: "住宅瑕疵担保履行法",
  law: "住宅瑕疵担保履行法11条〜15条",
  scenario:
    "宅地建物取引業者が自ら売主として、宅地建物取引業者でない買主に新築住宅を販売する場合の資力確保措置に関して判定せよ。",
  lesson: [
    "供託する業者は、基準日ごとに保証金の供託をし、免許権者に届け出る。不足して供託・届出をしないと、基準日の翌日から50日を経過した日以後は、新たな自ら売主の新築住宅の売買契約ができない(11条〜13条)。",
  ],
  choices: [
    {
      segments: [
        "住宅販売瑕疵担保保証金は、業者の主たる事務所の最寄りの供託所に供託しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "供託先は主たる事務所の最寄りの供託所だから", correct: true },
        { text: "引き渡した住宅の所在地の最寄りだから", correct: false },
        { text: "買主の住所地の最寄りだから", correct: false },
      ],
      explanation:
        "供託先は、主たる事務所の最寄りの供託所です。根拠: 11条6項",
    },
    {
      segments: [
        "住宅販売瑕疵担保保証金の供託は、国債証券や地方債証券などの有価証券をもって充てることができる。",
      ],
      correct: true,
      reasons: [
        { text: "有価証券での供託が認められるから", correct: true },
        { text: "金銭に限られるから", correct: false },
        { text: "有価証券は半額まで使えるから", correct: false },
      ],
      explanation:
        "保証金には、国債などの有価証券も使えます。根拠: 11条5項",
    },
    {
      segments: [
        "供託宅地建物取引業者は、新築住宅の買主に対し、供託所の所在地などについて、",
        "住宅を引き渡すまでに書面を交付して説明すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "説明は売買契約を締結するまでにしなければならないから", correct: true },
        { text: "説明は口頭でもよいから", correct: false },
        { text: "説明は基準日ごとにすればよいから", correct: false },
      ],
      explanation:
        "供託所などの説明は、契約を結ぶ前にします。根拠: 15条1項",
    },
    {
      segments: [
        "保証金の供託が必要な業者は、供託と届出をしなければ、基準日の翌日から起算して50日を経過した日以後、新たに自ら売主となる新築住宅の売買契約を締結してはならない。",
      ],
      correct: true,
      reasons: [
        { text: "供託と届出をしないと新規契約が制限されるから", correct: true },
        { text: "直ちに免許が取り消されるから", correct: false },
        { text: "媒介もできなくなるから", correct: false },
      ],
      explanation:
        "供託が必要な業者が供託と届出を怠ると、50日を経過した日以後は新しい売買契約ができません。保険ですべて措置した分の供託は不要です。根拠: 11条2項・13条",
    },
  ],
};
