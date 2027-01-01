import type { Question } from "@/types";

/** q746 国土利用計画法(国土利用計画法23条・24条・27条の4)。Issue #1408 */
export const kokudoTodokede7: Question = {
  id: "q746",
  topicId: "q25",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q746 参照",
  },
  lawVersion: {
    revisionId: "349AC1000000092_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-01)が基準日と一致しないため checked とする。",
  },
  category: "法令上の制限",
  topic: "国土利用計画法",
  law: "国土利用計画法23条・24条・27条の4",
  scenario:
    "国土利用計画法の届出に関して判定せよ。",
  lesson: [
    "事後届出は権利取得者が契約から2週間以内に、市町村長経由で知事に(23条1項)。面積は市街化区域2,000㎡、他の都市計画区域5,000㎡など。",
  ],
  choices: [
    {
      segments: [
        "事後届出は、権利取得者が、土地が所在する市町村の長を経由して、都道府県知事にする。",
      ],
      correct: true,
      reasons: [
        { text: "市町村長を経由して知事に届け出るから", correct: true },
        { text: "直接知事に届け出るから", correct: false },
        { text: "法務局に届け出るから", correct: false },
      ],
      explanation:
        "届出先は知事で、市町村長を経由します。根拠: 23条1項",
    },
    {
      segments: [
        "事後届出をした者への知事の勧告の期間は、合理的な理由があるときは、",
        "6週間の範囲内で延長することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "延長できるのは3週間の範囲内だから", correct: true },
        { text: "延長はできないから", correct: false },
        { text: "1か月の範囲内だから", correct: false },
      ],
      explanation:
        "勧告の期間の延長は、3週間の範囲内です。根拠: 24条3項",
    },
    {
      segments: [
        "一団の土地の一部ではない、都市計画区域外の9,000㎡の土地を売買する契約は、",
        "事後届出が必要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "都市計画区域外の10,000㎡未満で、一団の土地でもないから", correct: true },
        { text: "5,000㎡以上なら必要だから", correct: false },
        { text: "面積にかかわらず必要だから", correct: false },
      ],
      explanation:
        "都市計画区域外は、10,000㎡以上が届出対象です(一団の土地の例外は除く)。根拠: 23条2項1号ハ",
    },
    {
      segments: [
        "注視区域内の土地で事前届出をした者は、勧告や通知がなくても、",
        "届出の日から3週間を経過すれば契約を締結できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "6週間を経過するまで締結できないから", correct: true },
        { text: "届け出ればすぐ締結できるから", correct: false },
        { text: "2週間で締結できるから", correct: false },
      ],
      explanation:
        "届出の日から6週間を経過するまで、契約できません。根拠: 27条の4第3項",
    },
  ],
};
