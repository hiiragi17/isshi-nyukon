import type { Question } from "@/types";

/** q674 その他の法令上の制限(許可権者など)(景観法16条・18条・生産緑地法10条・自然公園法20条)。Issue #1302 */
export const sonotaHouki4: Question = {
  id: "q674",
  topicId: "q133",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q674 参照",
  },
  lawVersion: {
    revisionId: "416AC0000000110_20251001_507AC0000000025",
    verifiedAgainst: "2025-10-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-10-01)が基準日と一致しないため checked とする。revisionId は景観法の版。生産緑地法の版は 349AC0000000068_20250601_504AC0000000068。 自然公園法の版は 332AC0000000161_20250601_504AC0000000068。",
  },
  category: "法令上の制限",
  topic: "その他の法令上の制限(許可権者など)",
  law: "景観法16条・18条・生産緑地法10条・自然公園法20条",
  scenario:
    "景観法・生産緑地法・自然公園法の制限に関して判定せよ。",
  lesson: [
    "景観計画区域の届出。届出は事前にし、変更も事前に届け出る。受理から30日を過ぎるまで着手できない(16条・18条)。",
    "生産緑地は、主たる従事者の死亡などで買取りを申し出られる(10条2項)。国立・国定公園の非常災害の応急措置は許可がいらない(20条3項)。",
  ],
  choices: [
    {
      segments: [
        "景観法16条1項の届出をした者は、原則として、景観行政団体がその届出を受理した日から30日を経過した後でなければ、その届出に係る行為に着手してはならない。",
      ],
      correct: true,
      reasons: [
        { text: "着手は受理から30日経過後だから", correct: true },
        { text: "7日経過後だから", correct: false },
        { text: "届出をすればすぐ着手できるから", correct: false },
      ],
      explanation:
        "届出の受理から30日を過ぎるまで、原則着手できません。根拠: 景観法18条1項",
    },
    {
      segments: [
        "生産緑地の所有者は、告示の日以後に、農林漁業の主たる従事者が死亡したときは、市町村長に対し、その生産緑地を時価で買い取るべき旨を申し出ることができる。",
      ],
      correct: true,
      reasons: [
        { text: "主たる従事者の死亡は買取り申出の事由だから", correct: true },
        { text: "死亡しても申出はできないから", correct: false },
        { text: "申出先は都道府県知事だから", correct: false },
      ],
      explanation:
        "主たる従事者が死亡すると、市町村長に買取りを申し出られます。根拠: 生産緑地法10条2項",
    },
    {
      segments: [
        "国定公園の特別地域(特別保護地区を除く)内で、非常災害のために必要な応急措置として行う行為には、都道府県知事の許可を受ける必要はない。",
      ],
      correct: true,
      reasons: [
        { text: "非常災害の応急措置は許可の対象外だから", correct: true },
        { text: "応急措置でも許可が必要だから", correct: false },
        { text: "環境大臣の許可に切り替わるから", correct: false },
      ],
      explanation:
        "非常災害の応急措置は、許可なしで行えます。根拠: 自然公園法20条3項",
    },
    {
      segments: [
        "景観法16条1項の届出をした者が、届出事項のうち国土交通省令で定める事項を変更しようとするときは、",
        "変更した後30日以内に届け出れば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "あらかじめ変更の届出が必要だから", correct: true },
        { text: "変更には景観行政団体の長の許可が必要だから", correct: false },
        { text: "変更の届出は不要だから", correct: false },
      ],
      explanation:
        "届出事項の変更は、事前に届け出ます。根拠: 景観法16条2項",
    },
  ],
};
