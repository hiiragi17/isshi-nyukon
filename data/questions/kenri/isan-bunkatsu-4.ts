import type { Question } from "@/types";

/** q523 遺産分割(基準・認知・期間)(民法904条の3・906条・910条・912条・914条)。Issue #1096 */
export const isanBunkatsu4: Question = {
  id: "q523",
  topicId: "q214",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q523 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "遺産分割(基準・認知・期間)",
  law: "民法904条の3・906条・910条・912条・914条",
  scenario:
    "遺産の分割について、次の記述を判定せよ。",
  lesson: [
    "基準と認知。分割は、財産の性質や相続人の年齢、生活状況など一切の事情を考慮する(906条)。分割後に認知された相続人は、価額のみの支払を請求できる(910条)。",
    "期間と担保。相続開始から10年を過ぎた分割では、原則として特別受益や寄与分の規定を適用しない(904条の3)。分割で受けた債権(弁済期が来ていて条件のないもの)の債務者の資力は、分割の時を基準に相続分に応じて担保するが、遺言で別の意思があれば別(912条・914条)。",
  ],
  choices: [
    {
      segments: [
        "遺産の分割は、遺産に属する物又は権利の種類及び性質、各相続人の年齢、生活の状況その他一切の事情を考慮してする。",
      ],
      correct: true,
      reasons: [
        { text: "一切の事情を考慮して分割するから", correct: true },
        { text: "法定相続分どおりに、機械的に分けるから", correct: false },
        { text: "長男の意向を優先して分けるから", correct: false },
      ],
      explanation:
        "その通り(906条)。",
    },
    {
      segments: [
        "相続の開始後認知によって相続人となった者が分割を請求しようとする場合において、他の共同相続人が既に分割をしていたときは、価額のみによる支払の請求権を有する。",
      ],
      correct: true,
      reasons: [
        { text: "認知された者は、価額の支払を請求するから", correct: true },
        { text: "分割を全部やり直すから", correct: false },
        { text: "何も請求できないから", correct: false },
      ],
      explanation:
        "その通り(910条)。",
    },
    {
      segments: [
        "各共同相続人は、相続分に応じ、他の共同相続人が分割によって受けた弁済期にある無条件の債権について、分割の時における債務者の資力を担保する(遺言で別段の意思の表示はないものとする)。",
      ],
      correct: true,
      reasons: [
        { text: "相続分に応じて、資力を担保するから", correct: true },
        { text: "債権には、担保の責任がないから", correct: false },
        { text: "担保の責任は、債権者一人だけが負うから", correct: false },
      ],
      explanation:
        "その通り(912条1項)。",
    },
    {
      segments: [
        "相続開始の時から10年を経過する前に家庭裁判所に分割の請求をしていない場合でも、(やむを得ない事由はないものとする)10年経過後の分割では、",
        "特別受益や寄与分の規定は、当然に適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "10年経過後は、原則として適用しないから", correct: true },
        { text: "10年を過ぎると、分割ができなくなるから", correct: false },
        { text: "特別受益は、期間と関係がないから", correct: false },
      ],
      explanation:
        "誤り。原則として適用しません(904条の3)。",
    },
  ],
};
