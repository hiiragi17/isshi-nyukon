import type { Question } from "@/types";

/** q748 道路・防火・高さ制限(建築基準法61条〜65条)。Issue #1408 */
export const boukaChiiki2: Question = {
  id: "q748",
  topicId: "q49",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q748 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "法令上の制限",
  topic: "道路・防火・高さ制限",
  law: "建築基準法61条〜65条",
  scenario:
    "防火地域と準防火地域に関して判定せよ。",
  lesson: [
    "防火地域の看板で屋上や高さ3m超のものは不燃材料(64条)。地域がまたがれば、厳しい方の規定を全部に適用する。ただし防火地域外で防火壁により区画した場合、その防火壁外の部分は除く(65条)。",
  ],
  choices: [
    {
      segments: [
        "防火地域又は準防火地域内の建築物で、外壁が耐火構造のものは、その外壁を隣地境界線に接して設けることができる。",
      ],
      correct: true,
      reasons: [
        { text: "耐火構造の外壁は境界に接してよいから", correct: true },
        { text: "必ず50cm離すから", correct: false },
        { text: "準防火地域では接せないから", correct: false },
      ],
      explanation:
        "外壁が耐火構造なら、隣地境界線に接して設けられます。根拠: 63条",
    },
    {
      segments: [
        "防火地域内の看板は、",
        "高さ3mを超えるものでも、建築物の屋上になければ、不燃材料にする必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "高さ3mを超えるものも対象だから", correct: true },
        { text: "屋上の看板だけが対象だから", correct: false },
        { text: "高さ2m超なら対象だから", correct: false },
      ],
      explanation:
        "屋上のものと、高さ3mを超えるものが対象です。根拠: 64条",
    },
    {
      segments: [
        "建築物が防火地域と準防火地域にわたる場合、防火壁で区画されていなければ、",
        "全部に準防火地域内の建築物に関する規定を適用する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "厳しい防火地域の規定を全部に適用するから", correct: true },
        { text: "敷地の過半の地域で決めるから", correct: false },
        { text: "それぞれの部分に別々に適用するから", correct: false },
      ],
      explanation:
        "防火壁がなければ、全部に防火地域の規定を適用します。根拠: 65条2項",
    },
    {
      segments: [
        "準防火地域内の木造建築物等に附属する高さ2mを超える塀は、",
        "61条の政令の技術的基準に適合させる必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "除かれるのは木造建築物等でない建物の附属物だから", correct: true },
        { text: "準防火地域の塀はすべて対象外だから", correct: false },
        { text: "塀は建築物に含まれないから", correct: false },
      ],
      explanation:
        "除かれるのは、高さ2m以下か、木造でない建物に附属する門や塀です。根拠: 61条ただし書",
    },
  ],
};
