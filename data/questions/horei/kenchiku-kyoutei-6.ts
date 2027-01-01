import type { Question } from "@/types";

/** q765 建築協定(建築基準法73条・74条の2・75条の2・77条)。Issue #1408 */
export const kenchikuKyoutei6: Question = {
  id: "q765",
  topicId: "q285",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q765 参照",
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
  law: "建築基準法73条・74条の2・75条の2・77条",
  scenario:
    "建築基準法の建築協定に関して判定せよ。",
  lesson: [
    "認可された協定は縦覧に供する(73条3項)。隣接地の所有者等は後から加われる(75条の2第2項)。借主の権限に係る基準では借主も所有者等とみなす(77条)。",
  ],
  choices: [
    {
      segments: [
        "建築協定区域隣接地の土地の所有者等は、認可の公告の日以後いつでも、原則として全員の合意により、書面で意思を表示して協定に加わることができる。",
      ],
      correct: true,
      reasons: [
        { text: "隣接地の所有者等は後から加われるから", correct: true },
        { text: "認可の公告から1年以内に限られるから", correct: false },
        { text: "当初の協定者の全員の同意が必要だから", correct: false },
      ],
      explanation:
        "隣接地は、後から書面で加われます(借地がある場合は、その土地の所有者以外の全員の合意で足ります)。根拠: 75条の2第2項",
    },
    {
      segments: [
        "建築協定の建築物の基準が借主の権限に係る場合、その協定については、建物の借主は土地の所有者等とみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "借主の権限に係る基準では借主も当事者と扱うから", correct: true },
        { text: "借主は協定に一切関係しないから", correct: false },
        { text: "借主は常に所有者と同じ扱いだから", correct: false },
      ],
      explanation:
        "その協定に限り、借主は所有者等とみなされます。根拠: 77条",
    },
    {
      segments: [
        "協定の効力が及ばない者が所有する建築協定区域内の土地で、借地権が消滅した場合、その借地権の目的だった土地は、建築協定区域から除かれる。",
      ],
      correct: true,
      reasons: [
        { text: "効力が及ばない所有者の土地は区域から外れるから", correct: true },
        { text: "協定の効力が新たに及ぶから", correct: false },
        { text: "協定全体が廃止されるから", correct: false },
      ],
      explanation:
        "借地権が消えると、その土地は区域から除かれます。根拠: 74条の2第1項",
    },
    {
      segments: [
        "建築協定の認可をした市町村の長などは、",
        "建築協定書を事務所に備えて、一般の縦覧に供する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "協定書は一般の縦覧に供するから", correct: true },
        { text: "関係人にだけ見せればよいから", correct: false },
        { text: "公告をすれば縦覧は省けるから", correct: false },
      ],
      explanation:
        "協定書は、市町村の事務所で一般の縦覧に供します。根拠: 73条3項",
    },
  ],
};
