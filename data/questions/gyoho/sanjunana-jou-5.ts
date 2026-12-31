import type { Question } from "@/types";

/** q641 37条書面(宅建業法37条)。Issue #1302 */
export const sanjunanaJou5: Question = {
  id: "q641",
  topicId: "q13",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q641 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "37条書面",
  law: "宅建業法37条",
  scenario:
    "宅地建物取引業者の37条書面に関して、次の記述を判定せよ。",
  lesson: [
    "交付。業者は、自ら当事者なら相手方に、代理なら相手方と依頼者に、媒介なら当事者の双方に、遅滞なく37条書面を交付する。宅建士に記名させる(37条1項・3項)。",
    "記載。宅地建物の特定、代金と支払方法、引渡しの時期、移転登記の申請の時期などを記載する。定めがあるときに記載する事項もある(37条1項・2項)。",
  ],
  choices: [
    {
      segments: [
        "建物の売買の媒介で契約が成立したときは、当該契約の各当事者に、遅滞なく37条書面を交付しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "媒介は各当事者に交付するから", correct: true },
        { text: "依頼者にだけ交付すればよいから", correct: false },
        { text: "買主にだけ交付すればよいから", correct: false },
      ],
      explanation:
        "媒介では、売主と買主の両方に渡します。根拠: 37条1項",
    },
    {
      segments: [
        "建物の賃貸借の媒介では、建物の引渡しの時期を37条書面に記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "貸借でも引渡しの時期は必要だから", correct: true },
        { text: "貸借は引渡しの記載が不要だから", correct: false },
        { text: "定めがあるときだけだから", correct: false },
      ],
      explanation:
        "引渡しの時期は、貸借でも書きます。根拠: 37条2項1号",
    },
    {
      segments: [
        "建物の賃貸借の媒介の37条書面には、借賃の額とその支払の時期及び方法を記載しなければならないが、",
        "移転登記の申請の時期も、必ず記載しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "貸借の書面には移転登記の時期がないから", correct: true },
        { text: "定めがあれば必要だから", correct: false },
        { text: "建物だから必要だから", correct: false },
      ],
      explanation:
        "移転登記の申請の時期は、売買・交換の事項です。根拠: 37条2項",
    },
    {
      segments: [
        "業者が37条書面を作成したときは、宅地建物取引士をして記名させなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "記名は宅建士の役割だから", correct: true },
        { text: "記名は不要だから", correct: false },
        { text: "業者の代表者が記名するから", correct: false },
      ],
      explanation:
        "37条書面には、宅建士の記名が必要です。根拠: 37条3項",
    },
  ],
};
