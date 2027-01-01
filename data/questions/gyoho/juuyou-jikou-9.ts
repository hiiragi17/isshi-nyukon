import type { Question } from "@/types";

/** q770 重要事項説明(35条)(宅建業法35条1項14号、施行規則16条の4の3)。Issue #1408 */
export const juuyouJikou9: Question = {
  id: "q770",
  topicId: "q12",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q770 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "重要事項説明(35条)",
  law: "宅建業法35条1項14号、施行規則16条の4の3",
  scenario:
    "宅地建物取引業者が重要事項として説明する災害関係の事項に関して判定せよ。説明の相手方は宅建業者ではないものとする。",
  lesson: [
    "造成宅地防災区域・土砂災害警戒区域・津波災害警戒区域内である旨と、水害ハザードマップ上の所在地は、宅地と建物の売買でも貸借でも説明する(施行規則16条の4の3第1号〜第3号の2)。",
  ],
  choices: [
    {
      segments: [
        "宅地の貸借の媒介でも、その宅地が土砂災害警戒区域内にあるときは、その旨を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "土砂災害警戒区域は宅地の貸借でも説明事項だから", correct: true },
        { text: "宅地の貸借では区域の説明は不要だから", correct: false },
        { text: "建物がある場合に限って説明するから", correct: false },
      ],
      explanation:
        "土砂災害警戒区域内であることは、宅地の貸借でも説明します。根拠: 施行規則16条の4の3第2号",
    },
    {
      segments: [
        "建物の貸借の媒介でも、水害ハザードマップに建物の位置が表示されているときは、そのマップ上の所在地を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "水害ハザードマップの所在地は貸借でも説明事項だから", correct: true },
        { text: "売買と交換に限られるから", correct: false },
        { text: "浸水のおそれが高い区域に限られるから", correct: false },
      ],
      explanation:
        "マップに位置が表示されていれば、貸借でも所在地を説明します。根拠: 施行規則16条の4の3第3号の2",
    },
    {
      segments: [
        "建物の売買の媒介において、その建物が津波災害警戒区域内にあるときは、その旨を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "津波災害警戒区域内である旨は説明事項だから", correct: true },
        { text: "津波は説明事項に含まれないから", correct: false },
        { text: "買主が尋ねた場合に限って説明するから", correct: false },
      ],
      explanation:
        "津波災害警戒区域内であることは、説明事項です。根拠: 施行規則16条の4の3第3号",
    },
    {
      segments: [
        "宅地の売買の媒介において、その宅地が造成宅地防災区域内にあっても、",
        "建物を建てる予定がなければ、その旨を説明する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "建築の予定に関係なく説明事項だから", correct: true },
        { text: "造成宅地防災区域は建物だけの事項だから", correct: false },
        { text: "宅地建物取引業者間でなければ不要だから", correct: false },
      ],
      explanation:
        "建築の予定にかかわらず、区域内である旨を説明します。根拠: 施行規則16条の4の3第1号",
    },
  ],
};
