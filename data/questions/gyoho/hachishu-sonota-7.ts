import type { Question } from "@/types";

/** q796 8種制限(他人物売買・担保特約・割賦)(宅建業法33条の2・40条・42条・78条2項)。Issue #1408 */
export const hachishuSonota7: Question = {
  id: "q796",
  topicId: "q36",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q796 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "8種制限(他人物売買・担保特約・割賦)",
  law: "宅建業法33条の2・40条・42条・78条2項",
  scenario:
    "宅地建物取引業者Aが自ら売主となる売買契約に関して判定せよ。買主Bは宅地建物取引業者でないものとする。",
  lesson: [
    "担保責任の通知期間は、引渡しの日から2年以上とする特約を除き、民法より買主に不利な特約は無効(40条)。割賦販売では、30日以上の期間を定めて書面で催告した後でなければ、解除や残額の一括請求ができない(42条)。",
  ],
  choices: [
    {
      segments: [
        "Aは、担保責任を負う通知の期間を「引渡しの日から1年間」とする特約をした場合、",
        "その特約どおり、引渡しの日から1年間だけ責任を負う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "2年未満の特約は無効で民法の規定によることになるから", correct: true },
        { text: "無効になると期間は自動で2年になるから", correct: false },
        { text: "宅建業者の責任期間は必ず10年になるから", correct: false },
      ],
      explanation:
        "1年の特約は無効で、民法の原則(不適合を知った時から1年以内に通知)になります。根拠: 40条",
    },
    {
      segments: [
        "Aは、担保責任の通知の期間を「引渡しの日から3年間」とする特約をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "引渡しから2年以上とする特約は認められるから", correct: true },
        { text: "期間の特約は一切できないから", correct: false },
        { text: "2年ちょうどに限られるから", correct: false },
      ],
      explanation:
        "引渡しから2年以上の期間を定める特約は有効です。根拠: 40条1項",
    },
    {
      segments: [
        "Bが賦払金を支払わない場合、",
        "Aは、15日の期間を定めて書面で催告すれば、契約を解除することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "催告の期間は30日以上でなければならないから", correct: true },
        { text: "解除は裁判によるほかないから", correct: false },
        { text: "催告は口頭で20日あれば足りるから", correct: false },
      ],
      explanation:
        "30日以上の期間を定めて、書面で催告する必要があります。根拠: 42条1項",
    },
    {
      segments: [
        "Aは、Cが所有する宅地について、停止条件付きの取得契約を締結していれば、",
        "自ら売主としてBと売買契約を締結することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "効力の発生が条件に係る契約では例外に当たらないから", correct: true },
        { text: "予約でも一切認められないから", correct: false },
        { text: "他人の物は業者間でしか売れないから", correct: false },
      ],
      explanation:
        "条件が付いた取得契約では、他人の物件を自ら売主として売れません。根拠: 33条の2第1号",
    },
  ],
};
