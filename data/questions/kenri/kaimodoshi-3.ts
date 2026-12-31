import type { Question } from "@/types";

/** q473 買戻し(果実と利息・賃借人・共有持分)(民法579条・581条・585条)。Issue #1096 */
export const kaimodoshi3: Question = {
  id: "q473",
  topicId: "q274",
  addedAt: "2026-12-31",
  verified: false,
  source: {
    level: "unverified",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と見比べて作問した(AIの下書き照合。人は確認していない)。kenri-verification.md q473 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "権利関係(民法)",
  topic: "買戻し(果実と利息・賃借人・共有持分)",
  law: "民法579条・581条・585条",
  scenario:
    "不動産の売主Aと買主Bが、買戻しの特約をする場合について、次の記述を判定せよ。",
  lesson: [
    "特約と清算。買戻しの特約は売買契約と同時にする。別段の意思表示がなければ、不動産の果実と代金の利息は相殺したものとみなす(579条)。",
    "第三者との関係。特約を契約と同時に登記すれば、第三者に対抗できる。登記の後に対抗要件を備えた賃借人は、残存期間中の1年を超えない期間に限り、売主に対抗できる。売主を害する目的の賃貸借は別(581条)。",
  ],
  choices: [
    {
      segments: [
        "当事者が別段の意思を表示しなかったときは、不動産の果実と代金の利息とは、相殺したものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "特に定めがなければ、果実と利息は相殺したとみなすから", correct: true },
        { text: "Aは、利息を必ず支払い、果実は一切受け取れないから", correct: false },
        { text: "Bは、果実をすべてAに返さなければならないから", correct: false },
      ],
      explanation:
        "その通り(579条後段)。",
    },
    {
      segments: [
        "買戻しの特約の登記がされた後に対抗要件を備えた賃借人の権利は、売主を害する目的の賃貸借でない限り、残存期間中1年を超えない期間に限り、Aに対抗することができる。",
      ],
      correct: true,
      reasons: [
        { text: "登記後の賃借人も、1年以内の期間は対抗できるから", correct: true },
        { text: "登記後の賃借人は、どんな場合も一切対抗できないから", correct: false },
        { text: "登記後の賃借人は、残存期間の全部を対抗できるから", correct: false },
      ],
      explanation:
        "その通り(581条2項)。",
    },
    {
      segments: [
        "不動産の共有持分の買戻特約付売買で、不動産が競売されてBが買受人となった場合、Aは、競売の代金と583条に規定する費用を支払って買戻しをすることができ、このとき不動産全部の所有権を取得する。",
      ],
      correct: true,
      reasons: [
        { text: "競売の代金と費用を払えば、全部を買い戻せるから", correct: true },
        { text: "競売がされると、買戻権は必ず消滅するから", correct: false },
        { text: "買い戻せるのは、元の持分だけに限られるから", correct: false },
      ],
      explanation:
        "その通り(585条1項)。",
    },
    {
      segments: [
        "不動産の買戻しの特約は、",
        "売買契約を締結した後でも、別の合意によって新たにすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "買戻しの特約は、売買契約と同時にするものだから", correct: true },
        { text: "不動産の売買では、買戻しの特約は禁止されているから", correct: false },
        { text: "特約は、契約の前にしなければならないから", correct: false },
      ],
      explanation:
        "誤り。契約と同時です(579条)。",
    },
  ],
};
