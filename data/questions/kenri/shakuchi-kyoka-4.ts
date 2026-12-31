import type { Question } from "@/types";

/** q650 借地借家法(借地の裁判所の許可)(借地借家法17条・19条・20条)。Issue #1302 */
export const shakuchiKyoka4: Question = {
  id: "q650",
  topicId: "q215",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q650 参照",
  },
  lawVersion: {
    revisionId: "403AC0000000090_20230614_505AC0000000053",
    verifiedAgainst: "2023-06-14",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2023-06-14)が基準日と一致しないため checked とする。",
  },
  category: "権利関係(民法)",
  topic: "借地借家法(借地の裁判所の許可)",
  law: "借地借家法17条・19条・20条",
  scenario:
    "Aは、Bから土地を賃借して建物を所有している。借地に関する裁判所の許可について判定せよ。",
  lesson: [
    "借地条件と増改築。建物の種類等を制限する条件の変更は当事者の申立て、増改築の承諾に代わる許可は借地権者の申立てによる(17条1項・2項)。",
    "譲渡と競売。建物の譲渡は借地権者が、競売・公売で取得した第三者は自分で申し立てる(19条1項・20条1項)。裁判所は、原則として鑑定委員会の意見を聴く(17条6項・19条6項)。",
  ],
  choices: [
    {
      segments: [
        "裁判所は、借地条件の変更の裁判をする場合、特に必要がないと認めるときを除き、裁判をする前に鑑定委員会の意見を聴かなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "鑑定委員会の意見聴取が原則だから", correct: true },
        { text: "当事者の同意がある場合に限り聴くから", correct: false },
        { text: "意見を聴く制度はないから", correct: false },
      ],
      explanation:
        "特に必要がないときを除き、先に鑑定委員会の意見を聴きます。根拠: 17条6項",
    },
    {
      segments: [
        "Aが借地上の建物を第三者に譲渡しようとする場合の、借地権の譲渡の承諾に代わる許可は、Aの申立てによって行われる。",
      ],
      correct: true,
      reasons: [
        { text: "建物を譲渡する前は借地権者が申し立てるから", correct: true },
        { text: "建物を譲り受ける第三者が申し立てるから", correct: false },
        { text: "借地権設定者が申し立てるから", correct: false },
      ],
      explanation:
        "譲渡する前は、借地権者であるAが申し立てます。根拠: 19条1項",
    },
    {
      segments: [
        "借地権者から競売で建物を取得した第三者が、借地権の譲渡の承諾に代わる許可の申立てをすることができるのは、建物の代金を支払った後2か月以内に限られる。",
      ],
      correct: true,
      reasons: [
        { text: "競売の場合は代金の支払後2か月以内だから", correct: true },
        { text: "代金の支払後1年以内だから", correct: false },
        { text: "期間の制限はないから", correct: false },
      ],
      explanation:
        "競売で取得した人の申立ては、代金を払ってから2か月以内です。根拠: 20条3項",
    },
    {
      segments: [
        "裁判所は、借地上の建物の譲渡の承諾に代わる許可をする場合、",
        "当事者間の利益の衡平を図る必要があっても、Aに財産上の給付を命じる条件を付けることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "許可を財産上の給付に係らしめることができるから", correct: true },
        { text: "給付を命じる権限は裁判所にないから", correct: false },
        { text: "給付を命じるには借地権設定者の同意が必要だから", correct: false },
      ],
      explanation:
        "公平のため必要なら、許可の条件として金銭の支払いを求められます。根拠: 19条1項",
    },
  ],
};
