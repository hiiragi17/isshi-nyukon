import type { Question } from "@/types";

/** q846 固定資産税(地方税法349条・362条)。Issue #1516 */
export const koteiShisanzei7: Question = {
  id: "q846",
  topicId: "q28",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q846 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000226_20260401_508AC0000000002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "固定資産税",
  law: "地方税法349条・362条",
  scenario:
    "固定資産税の課税標準と徴収に関して判定せよ。",
  lesson: [
    "土地・家屋の価格は基準年度の価格を原則3年据え置く。地目の変換や改築などの特別の事情があれば見直す。納期は4月・7月・12月・2月中で条例が定める(349条・362条)。",
  ],
  choices: [
    {
      segments: [
        "基準年度の土地又は家屋に対して課する第二年度の固定資産税の課税標準は、原則として、基準年度の価格である。",
      ],
      correct: true,
      reasons: [
        { text: "第二年度も基準年度の価格に据え置くのが原則だから", correct: true },
        { text: "毎年度評価し直すのが原則だから", correct: false },
        { text: "第二年度は取得価格が課税標準だから", correct: false },
      ],
      explanation:
        "第二年度も、原則は基準年度の価格です。根拠: 349条2項",
    },
    {
      segments: [
        "地目の変換や家屋の改築などの特別の事情があって基準年度の価格によることが不適当と認められる場合、第二年度の課税標準は、類似の土地又は家屋の基準年度の価格に比準する価格となる。",
      ],
      correct: true,
      reasons: [
        { text: "特別の事情があれば類似の価格に比準するから", correct: true },
        { text: "特別の事情があっても据え置くから", correct: false },
        { text: "その年の売買価格をそのまま使うから", correct: false },
      ],
      explanation:
        "改築などの事情があれば、似た物件の価格を基にします。根拠: 349条2項ただし書",
    },
    {
      segments: [
        "固定資産税の納期は、",
        "法律により、毎年4月の1回と定められている。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "4月・7月・12月・2月中で条例で定めるから", correct: true },
        { text: "納期は毎月末と定められているから", correct: false },
        { text: "納期は納税者が自由に選べるから", correct: false },
      ],
      explanation:
        "納期は、4月、7月、12月、2月の中で市町村の条例が定めます。根拠: 362条1項",
    },
    {
      segments: [
        "固定資産税額(都市計画税を併せて徴収する場合は、その合算額)が市町村の条例で定める金額以下であるものについては、市町村は、いずれか一の納期において、その全額を徴収することができる。",
      ],
      correct: true,
      reasons: [
        { text: "少額なら一つの納期でまとめて徴収できるから", correct: true },
        { text: "少額でも必ず分けて徴収するから", correct: false },
        { text: "少額の固定資産税は免除されるから", correct: false },
      ],
      explanation:
        "少額なら、一つの納期でまとめて徴収できます。都市計画税を一緒に集めるときは、合計額で判定します。根拠: 362条2項",
    },
  ],
};
