import type { Question } from "@/types";

/** q702 法定相続分(民法900条・901条・909条の2)。Issue #1302 */
export const houteiSouzokubun4: Question = {
  id: "q702",
  topicId: "q23",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q702 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "法定相続分",
  law: "民法900条・901条・909条の2",
  scenario:
    "法定相続分に関して判定せよ。",
  lesson: [
    "子が数人なら相続分は均等(900条4号)。代襲する子の子は、親の受けるはずだった分を受け、数人いれば均等に分ける(901条1項)。",
    "遺産分割前でも、各相続人は、預貯金の3分の1に法定相続分を掛けた額(上限あり)を単独で引き出せる(909条の2)。",
  ],
  choices: [
    {
      segments: [
        "配偶者と子3人が相続人であるとき、各子の相続分は6分の1である。",
      ],
      correct: true,
      reasons: [
        { text: "子の分の2分の1を3人で均等に分けるから", correct: true },
        { text: "3分の1ずつだから", correct: false },
        { text: "4分の1ずつだから", correct: false },
      ],
      explanation:
        "子の分の2分の1を3人で分け、1人6分の1です。根拠: 900条1号・4号",
    },
    {
      segments: [
        "代襲相続人となる直系卑属が数人あるときは、各自は、直系尊属が受けるべきであった部分を均等に分ける。",
      ],
      correct: true,
      reasons: [
        { text: "親の分を引き継いで、その中で均等に分けるから", correct: true },
        { text: "他の子と同じ割合を別に受けるから", correct: false },
        { text: "長男が全部を受けるから", correct: false },
      ],
      explanation:
        "代襲する人が数人なら、親の分を分け合います。根拠: 901条1項・900条4号",
    },
    {
      segments: [
        "各共同相続人は、遺産分割の前でも、預貯金債権のうち相続開始の時の債権額の3分の1に自己の法定相続分を乗じた額は、法務省令で定める額を限度として、単独で権利を行使することができる。",
      ],
      correct: true,
      reasons: [
        { text: "一定の額までは単独で行使できると定められているから", correct: true },
        { text: "分割が終わるまで全額が凍結されるから", correct: false },
        { text: "相続人全員の同意がなければ一切できないから", correct: false },
      ],
      explanation:
        "預貯金は、一定の額まで1人で引き出せます。根拠: 909条の2",
    },
    {
      segments: [
        "909条の2の権利を行使した預貯金債権は、",
        "遺産の分割の対象にならず、法定相続分の計算に影響しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "行使した分は遺産の一部分割で取得したとみなされるから", correct: true },
        { text: "相続分と関係なく取得できるから", correct: false },
        { text: "後で返還する必要があるから", correct: false },
      ],
      explanation:
        "引き出した分は、一部の分割で取得した扱いになります。根拠: 909条の2",
    },
  ],
};
