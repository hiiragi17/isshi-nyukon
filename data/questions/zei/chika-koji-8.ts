import type { Question } from "@/types";

/** q868 地価公示(地価公示法1条の2・3条・5条・7条)。Issue #1516 */
export const chikaKoji8: Question = {
  id: "q868",
  topicId: "q30",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q868 参照",
  },
  lawVersion: {
    revisionId: "344AC0000000049_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日が基準日と一致しない法令があるため checked とする。",
  },
  category: "税・その他",
  topic: "地価公示",
  law: "地価公示法1条の2・3条・5条・7条",
  scenario:
    "地価公示法に関して判定せよ。",
  lesson: [
    "都市とその周辺で土地取引をする者は公示価格を指標にするよう努める。標準地は土地鑑定委員会が選定し、鑑定士は鑑定評価書を提出する。市町村長は図書を閲覧に供する。",
  ],
  choices: [
    {
      segments: [
        "標準地は、土地鑑定委員会が、自然的及び社会的条件からみて類似の利用価値を有すると認められる地域において選定する。",
      ],
      correct: true,
      reasons: [
        { text: "標準地は土地鑑定委員会が選定するから", correct: true },
        { text: "標準地は市町村長が選定するから", correct: false },
        { text: "標準地は不動産鑑定士が選定するから", correct: false },
      ],
      explanation:
        "標準地は、土地鑑定委員会が選びます。根拠: 3条",
    },
    {
      segments: [
        "標準地の鑑定評価を行った不動産鑑定士は、土地鑑定委員会に鑑定評価書を提出しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "鑑定評価書は委員会に提出するから", correct: true },
        { text: "評価書は都道府県知事に提出するから", correct: false },
        { text: "評価は口頭で報告すれば足りるから", correct: false },
      ],
      explanation:
        "鑑定士は、鑑定評価書を土地鑑定委員会に出します。根拠: 5条",
    },
    {
      segments: [
        "関係市町村の長は、送付を受けた図書を当該市町村の事務所で一般の閲覧に供しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "市町村の事務所で閲覧させるから", correct: true },
        { text: "閲覧は国土交通省だけで行うから", correct: false },
        { text: "閲覧は土地の所有者だけに認めるから", correct: false },
      ],
      explanation:
        "市町村長は、図書を事務所で一般に閲覧させます。根拠: 7条2項",
    },
    {
      segments: [
        "都市及びその周辺の地域等で土地の取引を行う者は、公示された価格を指標として取引を行うことが",
        "法律上の義務であり、これに反する取引は無効となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "指標とするのは努力義務だから", correct: true },
        { text: "指標にする義務はどこにも定めがないから", correct: false },
        { text: "違反には罰金だけが科されるから", correct: false },
      ],
      explanation:
        "公示価格を指標にするのは努力義務で、取引は無効になりません。根拠: 1条の2",
    },
  ],
};
