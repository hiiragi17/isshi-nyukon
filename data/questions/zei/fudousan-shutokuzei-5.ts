import type { Question } from "@/types";

/** q725 不動産取得税(地方税法73条の2・73条の13・73条の15の2)。Issue #1302 */
export const fudousanShutokuzei5: Question = {
  id: "q725",
  topicId: "q27",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q725 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000226_20260401_508AC0000000002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "不動産取得税",
  law: "地方税法73条の2・73条の13・73条の15の2",
  scenario:
    "不動産取得税に関して判定せよ。",
  lesson: [
    "不動産取得税は、不動産のある道府県が取得者に課す(73条の2第1項)。",
    "改築で家屋の価格が増えたら取得とみなし、増加した価格に課税する(73条の2第3項・73条の13第2項)。",
  ],
  choices: [
    {
      segments: [
        "家屋の改築により家屋の価格が増加した場合は、その改築を家屋の取得とみなして不動産取得税が課され、課税標準は改築により増加した価格である。",
      ],
      correct: true,
      reasons: [
        { text: "改築は増加した価格を課税標準にするから", correct: true },
        { text: "改築には課税されないから", correct: false },
        { text: "改築後の価格全体が課税標準だから", correct: false },
      ],
      explanation:
        "増加した価格に課税します。根拠: 73条の2第3項・73条の13第2項",
    },
    {
      segments: [
        "不動産取得税の課税標準は、原則として、不動産を取得した時における不動産の価格である。",
      ],
      correct: true,
      reasons: [
        { text: "取得した時の価格が課税標準だから", correct: true },
        { text: "賦課期日の価格が課税標準だから", correct: false },
        { text: "売買代金が当然に課税標準だから", correct: false },
      ],
      explanation:
        "取得した時の不動産の価格です。根拠: 73条の13第1項",
    },
    {
      segments: [
        "土地を取得した者が、その日から1年以内に隣接する土地を取得した場合は、前後の取得を一の土地の取得とみなして、免税点の規定を適用する。",
      ],
      correct: true,
      reasons: [
        { text: "1年以内の隣接地の取得は合算するから", correct: true },
        { text: "取得ごとに別々に判定するから", correct: false },
        { text: "3年以内なら合算するから", correct: false },
      ],
      explanation:
        "1年以内の隣接地は、1つの取得とみなして判定します。根拠: 73条の15の2第2項",
    },
    {
      segments: [
        "土地の取得については、課税標準となるべき額が",
        "30万円に満たない場合に限り、不動産取得税を課することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "土地の免税点は16万円だから", correct: true },
        { text: "土地の免税点は23万円だから", correct: false },
        { text: "土地には免税点がないから", correct: false },
      ],
      explanation:
        "土地の免税点は16万円です。根拠: 73条の15の2第1項",
    },
  ],
};
