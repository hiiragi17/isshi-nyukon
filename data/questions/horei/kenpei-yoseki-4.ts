import type { Question } from "@/types";

/** q671 建蔽率・容積率(建築基準法53条)。Issue #1302 */
export const kenpeiYoseki4: Question = {
  id: "q671",
  topicId: "q9",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q671 参照",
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
  law: "建築基準法53条",
  scenario:
    "建築基準法の建蔽率の制限に関して判定せよ。",
  lesson: [
    "建蔽率は建築面積の敷地面積に対する割合。同じ敷地に2以上の建物があれば合計する。商業地域は10分の8で固定(53条1項)。",
    "公園・広場・道路などの中の建物は、特定行政庁が安全上などに支障がないと認めて許可したものに限り、適用されない(53条6項)。",
  ],
  choices: [
    {
      segments: [
        "同一敷地内に2以上の建築物がある場合、建蔽率は、それらの建築面積の合計の敷地面積に対する割合である。",
      ],
      correct: true,
      reasons: [
        { text: "建築面積は合計して計算するから", correct: true },
        { text: "大きい建物だけで計算するから", correct: false },
        { text: "建物ごとに別々に制限するから", correct: false },
      ],
      explanation:
        "2棟以上あるときは、建築面積を合計して計算します。根拠: 53条1項",
    },
    {
      segments: [
        "用途地域の指定のない区域内の建築物の建蔽率の限度は、",
        "都市計画で定める数値となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "特定行政庁が都道府県都市計画審議会の議を経て定めるから", correct: true },
        { text: "国土交通大臣が定めるから", correct: false },
        { text: "一律に10分の6だから", correct: false },
      ],
      explanation:
        "指定のない区域は、特定行政庁が審議会の議を経て数値を定めます。根拠: 53条1項6号",
    },
    {
      segments: [
        "商業地域内の建築物の建蔽率の限度は、",
        "10分の6又は10分の8のうち都市計画で定めた数値である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "商業地域は一律に10分の8だから", correct: true },
        { text: "都市計画で3つから選ぶから", correct: false },
        { text: "商業地域に建蔽率の制限はないから", correct: false },
      ],
      explanation:
        "商業地域の建蔽率の限度は、一律に10分の8です。根拠: 53条1項4号",
    },
    {
      segments: [
        "公園内にある建築物は、",
        "特定行政庁の許可がなくても、当然に建蔽率の制限が適用されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "適用されないのは特定行政庁が許可したものに限られるから", correct: true },
        { text: "公園内には建築物を建てられないから", correct: false },
        { text: "建蔽率の制限は公園内でも常に適用されるから", correct: false },
      ],
      explanation:
        "公園内の建物は、特定行政庁の許可を受けたものが適用除外です。根拠: 53条6項3号",
    },
  ],
};
