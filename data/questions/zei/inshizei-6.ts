import type { Question } from "@/types";

/** q804 印紙税(印紙税法3条・8条・20条)。Issue #1408 */
export const inshizei6: Question = {
  id: "q804",
  topicId: "q29",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q804 参照",
  },
  lawVersion: {
    revisionId: "342AC0000000023_20260401_507AC0000000052",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "印紙税",
  law: "印紙税法3条・8条・20条",
  scenario:
    "印紙税の納付と過怠税に関して判定せよ。",
  lesson: [
    "課税文書を二人以上が共同して作成すれば、連帯して納税義務を負う(3条2項)。印紙をはり、消印する(8条)。作成の時までに納付しなければ、原則として本来の額とその2倍の合計(3倍)の過怠税。自主的な申出なら1.1倍。消印漏れは印紙の額面と同じ額。原則の3倍と消印漏れの過怠税は、1,000円に満たないときは1,000円。自主的な申出の1.1倍には、この下限はない(20条)。",
  ],
  choices: [
    {
      segments: [
        "一の課税文書を二人が共同して作成した場合、二人は、その印紙税を連帯して納める義務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "共同作成者は連帯納付義務を負うから", correct: true },
        { text: "半分ずつ負担すれば足りるから", correct: false },
        { text: "文書を保管する者だけが負うから", correct: false },
      ],
      explanation:
        "共同で作った文書の印紙税は、連帯して納めます。根拠: 3条2項",
    },
    {
      segments: [
        "課税文書にはり付けた印紙を消さなかった場合、消されていない印紙の額面金額に相当する過怠税(1,000円に満たないときは1,000円)が徴収される。",
      ],
      correct: true,
      reasons: [
        { text: "消印漏れの過怠税は額面相当だからだ", correct: true },
        { text: "額面の3倍が徴収されるから", correct: false },
        { text: "過怠税はかからないから", correct: false },
      ],
      explanation:
        "消印を忘れると、その印紙の額面と同じ額の過怠税です。1,000円未満なら1,000円になります。根拠: 20条3項・4項",
    },
    {
      segments: [
        "印紙税を納付しなかった課税文書の作成者は、",
        "納付しなかった印紙税の額の2倍の過怠税を徴収される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "本来の額と2倍の合計の3倍相当が徴収されるから", correct: true },
        { text: "本来の額と同じ額だけ徴収されるから", correct: false },
        { text: "10倍の額が徴収されるから", correct: false },
      ],
      explanation:
        "原則は、本来の額にその2倍を足した3倍です。根拠: 20条1項",
    },
    {
      segments: [
        "調査により過怠税の決定があることを予知せずに、自ら印紙税を納付していない旨を申し出たときは、過怠税は納付しなかった額の1.1倍になる。",
      ],
      correct: true,
      reasons: [
        { text: "自主的な申出は1割増しになるから", correct: true },
        { text: "過怠税が全額免除されるから", correct: false },
        { text: "2倍になるから", correct: false },
      ],
      explanation:
        "自分から申し出れば、1.1倍に軽くなります。根拠: 20条2項",
    },
  ],
};
