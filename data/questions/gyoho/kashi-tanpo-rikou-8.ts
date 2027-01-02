import type { Question } from "@/types";

/** q858 住宅瑕疵担保履行法(住宅瑕疵担保履行法11条〜13条)。Issue #1516 */
export const kashiTanpoRikou8: Question = {
  id: "q858",
  topicId: "q35",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q858 参照",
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
  law: "住宅瑕疵担保履行法11条〜13条",
  scenario:
    "自ら売主として新築住宅を販売する宅地建物取引業者の資力確保措置に関して判定せよ。",
  lesson: [
    "基準日から3週間以内に、基準日前10年間に引き渡した新築住宅について保証金を供託し、状況を免許権者に届け出る。怠ると、基準日の翌日から50日を経過した日以後は新規契約ができない(11〜13条)。",
  ],
  choices: [
    {
      segments: [
        "保証金の額の基礎となる新築住宅には、住宅販売瑕疵担保責任保険契約を締結し、買主に保険証券などを交付した住宅は含まれない。",
      ],
      correct: true,
      reasons: [
        { text: "保険を付けた住宅は供託の戸数から除くから", correct: true },
        { text: "保険を付けても戸数に含めるから", correct: false },
        { text: "保険の住宅は半分の戸数にするから", correct: false },
      ],
      explanation:
        "保険を付けて証券などを渡した住宅は、戸数に数えません。根拠: 11条2項",
    },
    {
      segments: [
        "基準日ごとに、保証金の供託及び保険契約の締結の状況を、免許をした国土交通大臣又は知事に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "基準日ごとの届出は義務だから", correct: true },
        { text: "届出は供託をした年だけでよいから", correct: false },
        { text: "届出先は住宅瑕疵担保責任保険法人だから", correct: false },
      ],
      explanation:
        "基準日ごとに、免許権者へ状況を届け出ます。根拠: 12条1項",
    },
    {
      segments: [
        "供託と届出をしないときは、基準日の翌日から起算して50日を経過した日以後は、新たに自ら売主となる新築住宅の売買契約を締結してはならない。",
      ],
      correct: true,
      reasons: [
        { text: "50日を経過すると新規契約が禁止されるから", correct: true },
        { text: "直ちに全ての業務が停止するから", correct: false },
        { text: "基準日から1年間は契約できるから", correct: false },
      ],
      explanation:
        "手続をしないと、50日を経過した日以後は新築の売買契約を結べません。根拠: 13条",
    },
    {
      segments: [
        "保証金の供託は、",
        "引き渡した新築住宅の所在地の最寄りの供託所にしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "供託先は主たる事務所の最寄りの供託所だから", correct: true },
        { text: "供託先は買主の住所地の供託所だから", correct: false },
        { text: "供託先は本店のある県庁だから", correct: false },
      ],
      explanation:
        "供託は、主たる事務所の最寄りの供託所にします。根拠: 11条6項",
    },
  ],
};
