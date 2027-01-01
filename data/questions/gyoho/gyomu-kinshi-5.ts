import type { Question } from "@/types";

/** q750 業務上の規制(禁止事項)(宅建業法45条・47条・47条の2、施行規則16条の11)。Issue #1408 */
export const gyomuKinshi5: Question = {
  id: "q750",
  topicId: "q129",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q750 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "業務上の規制(禁止事項)",
  law: "宅建業法45条・47条・47条の2、施行規則16条の11",
  scenario:
    "宅地建物取引業者の業務に関して判定せよ。",
  lesson: [
    "重要な事項の不告知・不実告知、不当に高額な報酬の要求、手付の信用供与は禁止(47条)。勧誘や解除をめぐる行為の規制もある(47条の2・施行規則16条の11)。",
  ],
  choices: [
    {
      segments: [
        "宅建業者は、契約の締結の勧誘をするに際し、取引の関係者の資力や信用に関する事項で相手方等の判断に重要な影響を及ぼすものについて、故意に事実を告げないことをしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "資力や信用の事項も不告知の禁止の対象だから", correct: true },
        { text: "物件そのものの事項だけが対象だから", correct: false },
        { text: "不実のことを告げなければ違反にならないから", correct: false },
      ],
      explanation:
        "取引の関係者の資力や信用も、対象に含まれます。根拠: 47条1号",
    },
    {
      segments: [
        "宅建業者の従業者は、契約の締結の勧誘をするに際し、",
        "利益の断定でなければ、将来の交通の利便について誤解させる断定的判断を提供してもよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "将来の環境や交通の断定的判断も禁止されるから", correct: true },
        { text: "利益が出ると言わなければ規制はないから", correct: false },
        { text: "書面で示せば提供できるから", correct: false },
      ],
      explanation:
        "将来の環境や交通などについて、誤解させる断定的判断を提供してはいけません。根拠: 施行規則16条の11第1号イ",
    },
    {
      segments: [
        "相手方が手付を放棄して契約を解除しようとするとき、宅建業者は、",
        "正当な理由がなくても、社内の方針であれば解除を拒むことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "正当な理由なく解除を拒んではならないから", correct: true },
        { text: "手付を放棄した解除は認められないから", correct: false },
        { text: "業者の同意がなければ解除できないから", correct: false },
      ],
      explanation:
        "手付放棄による解除を、正当な理由なく拒んだり妨げたりしてはいけません。根拠: 施行規則16条の11第3号",
    },
    {
      segments: [
        "宅建業者は、業務上知り得た秘密について、",
        "正当な理由がある場合でも、他に漏らすことは一切許されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "正当な理由があれば漏らすことができるから", correct: true },
        { text: "本人の死亡後は自由に話せるから", correct: false },
        { text: "廃業すれば義務がなくなるから", correct: false },
      ],
      explanation:
        "禁止されるのは、正当な理由なく漏らすことです。根拠: 45条",
    },
  ],
};
