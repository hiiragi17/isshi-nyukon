import type { Question } from "@/types";

/** q683 不動産取得税(地方税法73条の4・73条の13・73条の15の2)。Issue #1302 */
export const fudousanShutokuzei4: Question = {
  id: "q683",
  topicId: "q27",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q683 参照",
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
  law: "地方税法73条の4・73条の13・73条の15の2",
  scenario:
    "不動産取得税に関して判定せよ。",
  lesson: [
    "免税点。課税標準が、土地16万円、家屋の建築66万円(1戸)、その他の家屋34万円(1戸)に満たなければ課税しない(73条の15の2)。",
    "非課税と課税標準。公共の道路用の取得は非課税(73条の4)。改築は増加した価格が標準(73条の13)。1年以内の隣接地の取得は1つにまとめる。",
  ],
  choices: [
    {
      segments: [
        "土地の取得について、不動産取得税の課税標準となるべき額が16万円に満たない場合には、不動産取得税は課されない。",
      ],
      correct: true,
      reasons: [
        { text: "土地の免税点は16万円だから", correct: true },
        { text: "土地の免税点は10万円だから", correct: false },
        { text: "土地には免税点がないから", correct: false },
      ],
      explanation:
        "土地は、課税標準が16万円未満なら課税されません。根拠: 73条の15の2第1項",
    },
    {
      segments: [
        "家屋の改築をもって家屋の取得とみなして課税する場合の課税標準は、",
        "改築後の家屋全体の価格である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "改築により増加した価格が課税標準だから", correct: true },
        { text: "改築の工事費の全額だから", correct: false },
        { text: "改築前の価格だから", correct: false },
      ],
      explanation:
        "改築の場合は、値上がりした分だけに課税します。根拠: 73条の13第2項",
    },
    {
      segments: [
        "公共の用に供する道路の用に供するために不動産を取得した場合、",
        "その取得には不動産取得税が課される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "公共の道路用の取得は非課税だから", correct: true },
        { text: "課税されるが税率が半分になるから", correct: false },
        { text: "市町村が課税するから", correct: false },
      ],
      explanation:
        "公共の道路にする取得には、課税されません。根拠: 73条の4第3項",
    },
    {
      segments: [
        "土地を取得した者が隣接する土地を取得した場合、免税点の判定で前後の取得を一の土地の取得とみなすのは、",
        "取得の日から3年以内に隣接地を取得したときである。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "1年以内の隣接地の取得に限られるから", correct: true },
        { text: "5年以内だから", correct: false },
        { text: "期間の制限はないから", correct: false },
      ],
      explanation:
        "1年以内に隣の土地を取得すると、1つの取得とみなします。根拠: 73条の15の2第2項",
    },
  ],
};
