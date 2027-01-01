import type { Question } from "@/types";

/** q714 その他の法令上の制限(許可権者など)(生産緑地法3条・8条・10条、景観法16条)。Issue #1302 */
export const sonotaHouki5: Question = {
  id: "q714",
  topicId: "q133",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q714 参照",
  },
  lawVersion: {
    revisionId: "349AC0000000068_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-01)が基準日と一致しないため checked とする。revisionId は生産緑地法の版。景観法の版は 416AC0000000110_20251001_507AC0000000025。",
  },
  category: "法令上の制限",
  topic: "その他の法令上の制限(許可権者など)",
  law: "生産緑地法3条・8条・10条、景観法16条",
  scenario:
    "生産緑地法と景観法に関して判定せよ。",
  lesson: [
    "生産緑地地区内の建築や造成は、市町村長の許可(生産緑地法8条1項)。非常災害の応急措置は不要。",
    "景観計画区域内の建築などは、景観行政団体の長に事前の届出(景観法16条1項)。",
  ],
  choices: [
    {
      segments: [
        "生産緑地地区は、市街化区域内にある農地等で、500平方メートル以上の規模の区域などの条件を満たすものについて定めることができる(条例で規模の条件が別に定められた場合を除く)。",
      ],
      correct: true,
      reasons: [
        { text: "市街化区域内の500㎡以上の農地等が対象だから", correct: true },
        { text: "市街化調整区域の農地が対象だから", correct: false },
        { text: "1000㎡以上でないと定められないから", correct: false },
      ],
      explanation:
        "市街化区域内で500㎡以上が原則です。条例で別に定められます。根拠: 生産緑地法3条1項・2項",
    },
    {
      segments: [
        "生産緑地の所有者は、都市計画の告示の日から",
        "10年を経過すれば、市町村長に時価で買い取るべき旨を申し出ることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "原則は告示の日から30年経過後だから", correct: true },
        { text: "告示の日から20年経過後だから", correct: false },
        { text: "買取りの申出はできないから", correct: false },
      ],
      explanation:
        "申出は原則として30年経過後です。主たる従事者の死亡などの場合は別です。根拠: 生産緑地法10条",
    },
    {
      segments: [
        "生産緑地地区内で非常災害のため必要な応急措置として工作物を建てる場合は、",
        "あらかじめ市町村長の許可を受けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "応急措置は許可が不要だから", correct: true },
        { text: "すべての建築に事前の許可が必要だから", correct: false },
        { text: "国土交通大臣の許可が必要だから", correct: false },
      ],
      explanation:
        "非常災害の応急措置は許可不要です。行為の日から14日以内に届け出ます。根拠: 生産緑地法8条1項・6項",
    },
    {
      segments: [
        "景観計画区域内で建築物を新築しようとする国の機関は、",
        "一般の者と同じように、景観行政団体の長への届出をしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "国は届出ではなく通知をするから", correct: true },
        { text: "国には手続が何もないから", correct: false },
        { text: "国は許可を受けるから", correct: false },
      ],
      explanation:
        "国や地方公共団体は届出が不要で、あらかじめ通知します。根拠: 景観法16条5項",
    },
  ],
};
