import type { Question } from "@/types";

/** q695 広告規制(賃貸)(宅建業法2条2号・32条・34条)。Issue #1302 */
export const chintaiKoukoku6: Question = {
  id: "q695",
  topicId: "q11",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q695 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告規制(賃貸)",
  law: "宅建業法2条2号・32条・34条",
  scenario:
    "宅地建物取引業者Aの建物の貸借に関する広告と取引態様の明示に関して判定せよ。",
  lesson: [
    "宅建業は、売買・交換、または売買・交換・貸借の代理や媒介を業として行うこと(2条2号)。自分の物件を自ら貸すことは含まれない。",
    "媒介や代理で貸借を成立させる広告や注文では、取引態様の別を示す(34条)。",
  ],
  choices: [
    {
      segments: [
        "自己の所有する建物を自ら賃貸する行為は、宅地建物取引業に当たらないので、34条の取引態様の明示義務は生じない。",
      ],
      correct: true,
      reasons: [
        { text: "自ら貸借は宅建業の定義に含まれないから", correct: true },
        { text: "貸借の広告には常に明示が必要だから", correct: false },
        { text: "宅建業者なら自ら貸借も業になるから", correct: false },
      ],
      explanation:
        "自分の建物を自ら貸すのは、宅建業に当たりません。根拠: 2条2号・34条",
    },
    {
      segments: [
        "Aが建物の貸借の媒介をする場合の広告では、媒介して成立させることを明示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "媒介による貸借は取引態様の別を明示するから", correct: true },
        { text: "貸借の広告では明示は不要だから", correct: false },
        { text: "注文を受けるまで明示できないから", correct: false },
      ],
      explanation:
        "媒介で貸借を成立させる広告では、媒介と示します。根拠: 34条1項",
    },
    {
      segments: [
        "Aは、建物の貸借の媒介又は代理の注文を受けたときは、遅滞なく、その注文をした者に取引態様の別を明らかにしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "注文を受けたときに改めて明らかにするから", correct: true },
        { text: "広告で示していれば不要だから", correct: false },
        { text: "契約の直前にまとめて示せば足りるから", correct: false },
      ],
      explanation:
        "注文を受けたら、すぐに取引態様を示します。根拠: 34条2項",
    },
    {
      segments: [
        "建物の借賃の支払方法について著しく事実に相違する表示をすることは、",
        "貸借の広告なので、誇大広告の禁止に違反しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "貸借の広告でも誇大広告の禁止は適用されるから", correct: true },
        { text: "支払方法の表示は対象外だから", correct: false },
        { text: "借賃の額が正しければ問題ないから", correct: false },
      ],
      explanation:
        "借賃の支払方法の虚偽表示も禁止です。根拠: 32条",
    },
  ],
};
