import type { Question } from "@/types";

/** q711 建蔽率・容積率(建築基準法53条・53条の2)。Issue #1302 */
export const kenpeiYoseki5: Question = {
  id: "q711",
  topicId: "q9",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q711 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "法令上の制限",
  topic: "建蔽率・容積率",
  law: "建築基準法53条・53条の2",
  scenario:
    "建蔽率と敷地面積の制限に関して判定せよ。",
  lesson: [
    "建蔽率は建築面積÷敷地面積(53条1項)。限度の違う地域にまたがると、面積の割合で按分する(53条2項)。",
    "敷地が防火地域の内外にわたり建物全部が耐火建築物等なら、全部が防火地域内とみなす(53条7項)。",
  ],
  choices: [
    {
      segments: [
        "商業地域内の建築物の建蔽率の限度は、原則として10分の8である。",
      ],
      correct: true,
      reasons: [
        { text: "商業地域は法律で10分の8と定められているから", correct: true },
        { text: "商業地域は10分の6か10分の8を都市計画で選ぶから", correct: false },
        { text: "商業地域には建蔽率の制限がないから", correct: false },
      ],
      explanation:
        "商業地域は10分の8です。緩和などは別にあります。根拠: 53条1項4号",
    },
    {
      segments: [
        "建築物の敷地が建蔽率の限度の異なる2つの地域にわたる場合、建蔽率は、各地域の限度に敷地面積の割合を乗じたものの合計以下でなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "面積の割合で按分するから", correct: true },
        { text: "過半の地域の限度を使うから", correct: false },
        { text: "厳しい方の限度を使うから", correct: false },
      ],
      explanation:
        "建蔽率は面積の割合で按分します。根拠: 53条2項",
    },
    {
      segments: [
        "敷地が防火地域の内外にわたる場合に、敷地内の建築物の全部が耐火建築物等であるときは、建蔽率の緩和では、敷地の全てが防火地域内にあるものとみなす。",
      ],
      correct: true,
      reasons: [
        { text: "全部が耐火建築物等なら防火地域内とみなすから", correct: true },
        { text: "敷地の過半で決まるから", correct: false },
        { text: "地域ごとに別々に扱うから", correct: false },
      ],
      explanation:
        "全部が耐火建築物等なら、敷地全体を防火地域内とみなします。根拠: 53条7項",
    },
    {
      segments: [
        "用途地域で敷地面積の最低限度が定められた場合でも、公衆便所や巡査派出所で公益上必要なものの敷地は、",
        "その最低限度以上でなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "公益上必要なものは適用が除かれるから", correct: true },
        { text: "敷地面積の最低限度に例外はないから", correct: false },
        { text: "建蔽率の制限だけが除かれるから", correct: false },
      ],
      explanation:
        "公衆便所や巡査派出所などの敷地には、最低限度は適用されません。根拠: 53条の2第1項",
    },
  ],
};
