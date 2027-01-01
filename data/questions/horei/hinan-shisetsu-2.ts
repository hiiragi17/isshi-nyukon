import type { Question } from "@/types";

/** q745 単体規定(避難施設)(建築基準法施行令117条・119条・121条・126条の6)。Issue #1408 */
export const hinanShisetsu2: Question = {
  id: "q745",
  topicId: "q69",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q745 参照",
  },
  lawVersion: {
    revisionId: "325CO0000000338_20251201_507CO0000000377",
    verifiedAgainst: "2025-12-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-12-01)が基準日と一致しないため checked とする。",
  },
  category: "法令上の制限",
  topic: "単体規定(避難施設)",
  law: "建築基準法施行令117条・119条・121条・126条の6",
  scenario:
    "建築物の避難施設に関して判定せよ。",
  lesson: [
    "避難施設の節は、別表第一(い)欄(一)〜(四)項の特殊建築物、階数3以上の建築物、延べ面積1,000㎡超の建築物などに適用される(施行令117条1項)。",
  ],
  choices: [
    {
      segments: [
        "施行令の避難施設の節の規定は、階数が3以上である建築物に適用される。",
      ],
      correct: true,
      reasons: [
        { text: "階数3以上は適用対象だから", correct: true },
        { text: "階数5以上だけが対象だから", correct: false },
        { text: "特殊建築物だけが対象だから", correct: false },
      ],
      explanation:
        "階数3以上の建築物は、適用対象です。根拠: 施行令117条1項",
    },
    {
      segments: [
        "建築物が開口部のない耐火構造の床又は壁で区画されていても、その部分は、",
        "避難施設の節の適用では、1つの建築物とみなす。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "区画された部分は別の建築物とみなすから", correct: true },
        { text: "出入口がなくても一体だから", correct: false },
        { text: "面積を合算して判定するから", correct: false },
      ],
      explanation:
        "開口部のない耐火構造で区画された部分は、別の建築物とみなします。根拠: 施行令117条2項1号",
    },
    {
      segments: [
        "小学校の児童用の廊下で両側に居室があるものの幅は、",
        "1.6m以上あれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "両側居室の小学校は2.3m以上だから", correct: true },
        { text: "片側廊下と同じ1.8m以上でよいから", correct: false },
        { text: "幅の定めはないから", correct: false },
      ],
      explanation:
        "小・中・高などの児童生徒用で両側居室なら、2.3m以上です。根拠: 施行令119条",
    },
    {
      segments: [
        "非常用の進入口を設けなければならない階であっても、",
        "非常用エレベーターを設置していれば、必ず進入口を設けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "非常用エレベーターがあれば進入口は不要になるから", correct: true },
        { text: "進入口は例外なく必要だから", correct: false },
        { text: "進入口は地階だけの規定だから", correct: false },
      ],
      explanation:
        "129条の13の3に適合するエレベーターがあれば、進入口は不要です。根拠: 施行令126条の6第1号",
    },
  ],
};
