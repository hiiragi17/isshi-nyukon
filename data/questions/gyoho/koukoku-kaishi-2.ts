import type { Question } from "@/types";

/** q400 広告開始時期の制限・取引態様の明示(宅建業法33条・34条・36条)。Issue #848 */
export const koukokuKaishi2: Question = {
  id: "q400",
  topicId: "q73",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにするだけ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q400 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告開始時期の制限・取引態様の明示",
  law: "宅建業法33条・34条・36条",
  scenario:
    "宅地建物取引業者Aは、建築確認が必要な工事で、まだ完了していない建物について、広告や取引をしようとしている。次の記述を判定せよ。",
  lesson: [
    "時期の制限。工事の完了前は、建築確認などの処分があった後でなければ、売買その他の業務の広告はできない(33条)。自ら当事者としての売買・交換の契約、その代理・媒介の契約締結も同じ(36条)。",
    "取引態様の別。広告をするときは明示し(34条1項)、注文を受けたときは遅滞なく、注文をした者に明らかにする(同条2項)。",
  ],
  choices: [
    {
      segments: [
        "Aは、建築確認を受ける前は、自ら売主として、その建物の売買契約を締結してはならない。",
      ],
      correct: true,
      reasons: [
        { text: "確認の前は、売買の契約を締結できないから", correct: true },
        { text: "確認の申請をしていれば、契約を締結できるから", correct: false },
        { text: "手付を受け取らなければ、契約を締結できるから", correct: false },
      ],
      explanation:
        "その通り。確認の後でなければ締結できません(36条)。",
    },
    {
      segments: [
        "Aは、建築確認を受ける前は、その建物の貸借の媒介に関する広告をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "広告の時期の制限は、貸借の広告にも及ぶから", correct: true },
        { text: "広告の時期の制限は、売買の広告だけが対象だから", correct: false },
        { text: "貸借の広告は、宅建業の業務に当たらないから", correct: false },
      ],
      explanation:
        "その通り。貸借の広告も制限されます(33条)。",
    },
    {
      segments: [
        "Aは、建物の売買に関する注文を受けたときは、遅滞なく、その注文をした者に対し、取引態様の別を明らかにしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "注文を受けたときは、遅滞なく明らかにするから", correct: true },
        { text: "取引態様は、契約の後に伝えれば足りるから", correct: false },
        { text: "注文者が求めたときだけ、明らかにすればよいから", correct: false },
      ],
      explanation:
        "その通り(34条2項)。",
    },
    {
      segments: [
        "Aが自ら売主となって建物を売買する場合の広告では、",
        "取引態様の別を明示する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "自ら当事者となる場合も、明示が必要だから", correct: true },
        { text: "明示が必要なのは、媒介の広告だけだから", correct: false },
        { text: "売主が業者なら、当然に分かるから", correct: false },
      ],
      explanation:
        "誤り。自ら当事者となる場合も明示します(34条1項)。",
    },
  ],
};
