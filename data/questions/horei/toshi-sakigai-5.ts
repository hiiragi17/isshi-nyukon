import type { Question } from "@/types";

/** q715 都市計画事業の制限と先買い(都市計画法52条の2・53条・65条・67条)。Issue #1302 */
export const toshiSakigai5: Question = {
  id: "q715",
  topicId: "q288",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q715 参照",
  },
  lawVersion: {
    revisionId: "343AC0000000100_20250604_507AC0000000051",
    verifiedAgainst: "2025-06-04",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-04)が基準日と一致しないため checked とする。",
  },
  category: "法令上の制限",
  topic: "都市計画事業の制限と先買い",
  law: "都市計画法52条の2・53条・65条・67条",
  scenario:
    "都市計画の制限に関して判定せよ。",
  lesson: [
    "都市計画施設の区域内の建築は許可(53条1項)。事業の認可後の事業地内は、障害となるおそれのある行為に許可(65条1項)。",
    "事業地内の有償譲渡は施行者に届け出る(67条1項)。",
  ],
  choices: [
    {
      segments: [
        "都市計画施設の区域内で建築物を建築しようとする者は、原則として、都道府県知事等の許可を受けなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "都市計画施設の区域内の建築は許可制だから", correct: true },
        { text: "届出で足りるから", correct: false },
        { text: "制限は事業の認可後に始まるから", correct: false },
      ],
      explanation:
        "都市計画決定の段階から、建築には許可が必要です。根拠: 53条1項",
    },
    {
      segments: [
        "都市計画事業の認可の告示があった後、事業地内で、事業の施行の障害となるおそれがある土地の形質の変更をしようとする者は、都道府県知事等の許可を受けなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "事業地内の障害となる行為は許可制だから", correct: true },
        { text: "施行者に届け出れば足りるから", correct: false },
        { text: "非常災害でなければ禁止されるから", correct: false },
      ],
      explanation:
        "事業地内では、知事等の許可が必要です。根拠: 65条1項",
    },
    {
      segments: [
        "市街地開発事業等予定区域内で国が行う建築物の建築は、国の機関と都道府県知事等との協議が成立することで、許可があったものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "国の行為は協議の成立で許可とみなすから", correct: true },
        { text: "国は何の手続もいらないから", correct: false },
        { text: "国も通常どおり許可を申請するから", correct: false },
      ],
      explanation:
        "国は、協議が成立すれば許可があったものとみなされます。根拠: 52条の2第2項",
    },
    {
      segments: [
        "事業地内の土地建物等の有償譲渡の届出があった後30日以内に、施行者が買い取る旨を通知した場合でも、",
        "改めて売買契約を結ばなければ、売買は成立しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "通知により売買が成立したとみなされるから", correct: true },
        { text: "通知は協議の申入れにすぎないから", correct: false },
        { text: "知事の許可がないと成立しないから", correct: false },
      ],
      explanation:
        "届出の予定対価の額で、売買が成立したとみなされます。根拠: 67条2項",
    },
  ],
};
