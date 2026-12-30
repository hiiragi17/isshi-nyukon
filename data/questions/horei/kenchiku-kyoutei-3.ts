import type { Question } from "@/types";

/** q429 建築協定(建築基準法71条〜73条・75条の2)。Issue #848 */
export const kenchikuKyoutei3: Question = {
  id: "q429",
  topicId: "q285",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にしてレビューを通ったらマージまで進めてよい」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q429 参照",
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
  law: "建築基準法71条〜73条・75条の2",
  scenario:
    "建築基準法の建築協定の手続に関する次の記述を判定せよ。",
  lesson: [
    "認可まで。市町村の長は、協定書の提出を公告して20日以上の縦覧に供し、そのあと公開の意見聴取を行う(71条・72条)。",
    "認可と加入。特定行政庁は認可を公告する(73条2項)。区域内で効力が及ばない土地の所有者は、公告の日以後、書面の意思表示で加入できる(75条の2第1項)。",
  ],
  choices: [
    {
      segments: [
        "市町村の長は、建築協定書の提出があった場合には、遅滞なく公告し、20日以上の相当の期間を定めて、関係人の縦覧に供しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "提出の公告と、20日以上の縦覧が必要だから", correct: true },
        { text: "縦覧の手続は、定められていないから", correct: false },
        { text: "縦覧の期間は、7日以内と定められているから", correct: false },
      ],
      explanation:
        "その通り(71条)。",
    },
    {
      segments: [
        "市町村の長は、建築協定書の縦覧期間の満了後、関係人の出頭を求めて、公開による意見の聴取を行わなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "縦覧のあと、公開の意見聴取を行うから", correct: true },
        { text: "意見の聴取は、非公開で行うから", correct: false },
        { text: "意見の聴取は、任意だから", correct: false },
      ],
      explanation:
        "その通り(72条1項)。",
    },
    {
      segments: [
        "建築協定区域内の土地の所有者で、その建築協定の効力が及ばないものは、認可の公告のあった日以後いつでも、特定行政庁に書面で意思を表示して、建築協定に加わることができる。",
      ],
      correct: true,
      reasons: [
        { text: "効力が及ばない所有者は、後から加入できるから", correct: true },
        { text: "後から加わるには、全員の合意が必要だから", correct: false },
        { text: "加入できるのは、公告の前だけだから", correct: false },
      ],
      explanation:
        "その通り(75条の2第1項)。",
    },
    {
      segments: [
        "特定行政庁は、建築協定の認可をした場合でも、",
        "その旨を公告する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "認可をしたときは、遅滞なく公告するから", correct: true },
        { text: "公告をするのは、認可しない場合だけだから", correct: false },
        { text: "公告に代えて、国土交通大臣に届け出るから", correct: false },
      ],
      explanation:
        "誤り。公告します(73条2項)。",
    },
  ],
};
