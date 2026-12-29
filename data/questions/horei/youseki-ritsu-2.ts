import type { Question } from "@/types";

/** q403 容積率(建築基準法52条)。Issue #848 */
export const yousekiRitsu2: Question = {
  id: "q403",
  topicId: "q10",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにするだけ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q403 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "法令上の制限",
  topic: "容積率",
  law: "建築基準法52条",
  scenario:
    "建築物の容積率に関する次の記述を、建築基準法に基づいて判定せよ。特定行政庁の許可や指定による特例と、特定道路に接続する場合の緩和は、記述にあるものを除き考えないものとする。",
  lesson: [
    "前面道路。幅員が12m未満のときは、幅員に法定の数値を乗じた値以下という制限も受ける。道路が2以上あるときは幅員が最大のもの(52条2項)。幅員15m以上の特定道路に接続する幅員6m以上12m未満の前面道路のうち、特定道路からの延長が70m以内の部分に敷地が接する場合は、幅員に政令の数値を加える緩和がある(同条9項)。",
    "延べ面積。政令で定める昇降機の昇降路や、共同住宅の共用の廊下・階段の床面積は算入しない(52条6項)。地階で天井が地盤面から1m以下の住宅・老人ホーム等の部分は、その用途の部分の合計(昇降機の昇降路など6項の部分を除く)の3分の1まで算入しない(同条3項)。",
  ],
  choices: [
    {
      segments: [
        "前面道路の幅員が12メートル未満である建築物の容積率は、都市計画で定められた限度のほか、前面道路の幅員に法定の数値を乗じた値以下でなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "12m未満の道路では、幅員による制限も受けるから", correct: true },
        { text: "幅員による制限は、4m未満の道路だけだから", correct: false },
        { text: "都市計画の限度があれば、幅員の制限はないから", correct: false },
      ],
      explanation:
        "その通り(52条2項)。",
    },
    {
      segments: [
        "老人ホームや福祉ホームなどの用途の部分がない建築物では、地階で天井が地盤面からの高さ1メートル以下にある住宅の用途の部分の床面積は、住宅の用途の部分の床面積の合計の3分の1を限度として、容積率の算定の延べ面積に算入しない。",
      ],
      correct: true,
      reasons: [
        { text: "住宅の地階は、3分の1まで算入しないから", correct: true },
        { text: "住宅の地階は、すべて算入するから", correct: false },
        { text: "住宅の地階は、面積にかかわらず算入しないから", correct: false },
      ],
      explanation:
        "その通り。住宅の部分の合計の3分の1が上限です。昇降路など6項の部分は除いて計算します(52条3項)。",
    },
    {
      segments: [
        "政令で定める昇降機の昇降路の部分の床面積は、容積率の算定の基礎となる延べ面積に算入しない。",
      ],
      correct: true,
      reasons: [
        { text: "昇降路の部分は、算入しないと定められているから", correct: true },
        { text: "昇降路は、3分の1だけ算入しないから", correct: false },
        { text: "建築物の床面積は、すべて算入するから", correct: false },
      ],
      explanation:
        "その通り(52条6項1号)。",
    },
    {
      segments: [
        "前面道路が2つある建築物の敷地では、",
        "前面道路の幅員による容積率の制限は、幅員の小さいほうを基準にする。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "前面道路が2以上なら、幅員の最大のものが基準だから", correct: true },
        { text: "安全のため、小さいほうを基準にするから", correct: false },
        { text: "2つの幅員の平均を基準にするから", correct: false },
      ],
      explanation:
        "誤り。大きいほうが基準です(52条2項)。",
    },
  ],
};
