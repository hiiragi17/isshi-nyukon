import type { Question } from "@/types";

/** q677 遊休土地(国土利用計画法23条・25条・28条・31条)。Issue #1302 */
export const yuukyuuTochi4: Question = {
  id: "q677",
  topicId: "q287",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q677 参照",
  },
  lawVersion: {
    revisionId: "349AC1000000092_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-01)が基準日と一致しないため checked とする。",
  },
  category: "法令上の制限",
  topic: "遊休土地",
  law: "国土利用計画法23条・25条・28条・31条",
  scenario:
    "国土利用計画法の遊休土地に関する措置について判定せよ。",
  lesson: [
    "通知の要件。取得後2年を経過した一定面積以上の土地で未利用のもの。権利者がいれば権利者と所有者に通知する(28条1項)。",
    "面積と勧告。監視区域などでない場合は市街化区域2,000㎡、他の都市計画区域5,000㎡以上(23条2項)。勧告後は措置の報告を求められる(25条・31条2項)。",
  ],
  choices: [
    {
      segments: [
        "都道府県知事は、遊休土地の利用又は処分に関する計画の変更などを勧告した場合、必要があると認めるときは、勧告に基づいて講じた措置について報告をさせることができる。",
      ],
      correct: true,
      reasons: [
        { text: "勧告の措置の報告の規定が準用されるから", correct: true },
        { text: "報告を求める規定はないから", correct: false },
        { text: "報告を受けるのは国土交通大臣だから", correct: false },
      ],
      explanation:
        "勧告後の措置は、知事が報告させることができます。根拠: 31条2項・25条",
    },
    {
      segments: [
        "規制区域及び監視区域以外の区域のうち、市街化区域を除く都市計画区域では、遊休土地となる面積の要件は、",
        "一団の土地で10,000㎡以上である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "市街化区域以外の都市計画区域は5,000㎡以上だから", correct: true },
        { text: "2,000㎡以上だから", correct: false },
        { text: "面積の要件はないから", correct: false },
      ],
      explanation:
        "市街化区域以外の都市計画区域では、5,000㎡以上が要件です。根拠: 28条1項・23条2項",
    },
    {
      segments: [
        "遊休土地の全部に地上権が設定されている場合、遊休土地である旨の通知は、",
        "土地の所有者にだけすればよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "権利を有する者と所有者の両方に通知するから", correct: true },
        { text: "地上権者にだけすればよいから", correct: false },
        { text: "通知は公告に代えるから", correct: false },
      ],
      explanation:
        "地上権などがあるときは、権利者と所有者の両方に通知します。根拠: 28条1項",
    },
    {
      segments: [
        "遊休土地である旨の通知の要件は、",
        "土地の所有者が当該土地を取得した後1年を経過していることである。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "取得後2年を経過していることが要件だから", correct: true },
        { text: "取得後3年だから", correct: false },
        { text: "取得の時期は問わないから", correct: false },
      ],
      explanation:
        "取得してから2年を過ぎた土地が対象です。根拠: 28条1項2号",
    },
  ],
};
