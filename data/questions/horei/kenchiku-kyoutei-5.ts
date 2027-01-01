import type { Question } from "@/types";

/** q710 建築協定(建築基準法69条・70条・75条の2・76条・76条の3)。Issue #1302 */
export const kenchikuKyoutei5: Question = {
  id: "q710",
  topicId: "q285",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q710 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "法令上の制限",
  topic: "建築協定",
  law: "建築基準法69条・70条・75条の2・76条・76条の3",
  scenario:
    "建築協定に関して判定せよ。",
  lesson: [
    "建築協定は、条例で締結できると定めた区域で結ぶ(69条)。締結は土地所有者等の全員の合意。ただし借地権の目的となっている土地がある場合、その土地の所有者の合意はいらない(70条3項)。廃止は過半数の合意(76条1項)。どちらも特定行政庁の認可が必要。",
    "土地の所有者が1人だけでも定められる(76条の3第1項)。",
  ],
  choices: [
    {
      segments: [
        "認可を受けた建築協定を廃止しようとする場合は、原則として、協定区域内の土地の所有者等の過半数の合意でその旨を定め、特定行政庁の認可を受けなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "廃止は過半数の合意と認可によるから", correct: true },
        { text: "廃止には全員の合意が必要だから", correct: false },
        { text: "廃止に認可はいらないから", correct: false },
      ],
      explanation:
        "廃止は過半数の合意で定め、認可を受けます。根拠: 76条1項",
    },
    {
      segments: [
        "建築協定区域内の土地の所有者で協定の効力が及ばないものは、認可の公告の日以後、",
        "1年以内に限り、協定に加わることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "公告の日以後はいつでも加われるから", correct: true },
        { text: "公告後は加われないから", correct: false },
        { text: "全員の同意がないと加われないから", correct: false },
      ],
      explanation:
        "公告の日以後なら、いつでも書面で意思を示して加われます。期限はありません。根拠: 75条の2第1項",
    },
    {
      segments: [
        "建築協定は、",
        "条例で協定を締結できる旨が定められていない区域でも、全員が合意すれば締結できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "条例で締結できると定めた区域が前提だから", correct: true },
        { text: "どの区域でも合意だけで締結できるから", correct: false },
        { text: "国の許可があれば締結できるから", correct: false },
      ],
      explanation:
        "建築協定は、市町村の条例で締結できると定めた場合に結べます。根拠: 69条",
    },
    {
      segments: [
        "一の所有者以外に土地の所有者等がいない土地の所有者は、",
        "その土地を区域とする建築協定を定めることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "所有者が1人でも定められるから", correct: true },
        { text: "協定は2人以上でないと定められないから", correct: false },
        { text: "借地人がいる場合だけ定められるから", correct: false },
      ],
      explanation:
        "条例で定める区域内なら、所有者1人でも協定を定められます。根拠: 76条の3第1項",
    },
  ],
};
