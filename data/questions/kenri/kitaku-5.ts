import type { Question } from "@/types";

/** q755 寄託(民法657条の2・665条・666条・646条・591条)。Issue #1408 */
export const kitaku5: Question = {
  id: "q755",
  topicId: "q280",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q755 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "寄託",
  law: "民法657条の2・665条・666条・646条・591条",
  scenario:
    "AがBに物や金銭を預ける寄託に関して判定せよ。",
  lesson: [
    "寄託者は、受寄者が受け取るまで解除できる(657条の2第1項)。受け取った物の引渡しなどは委任の規定を準用する(665条)。",
  ],
  choices: [
    {
      segments: [
        "書面による無報酬の寄託のBは、受け取るべき時期を過ぎてもAが物を引き渡さないため、相当の期間を定めて催告し、期間内に引渡しがなければ、契約を解除できる。",
      ],
      correct: true,
      reasons: [
        { text: "催告して引渡しがなければ解除できるから", correct: true },
        { text: "書面による寄託は一切解除できないから", correct: false },
        { text: "催告なしに直ちに解除できるから", correct: false },
      ],
      explanation:
        "書面の無報酬寄託でも、催告のうえで解除できます。根拠: 657条の2第3項",
    },
    {
      segments: [
        "Aは、Bが寄託物を受け取るまで、契約を解除できる。この場合、解除で損害を受けたBは、Aに賠償を請求できる。",
      ],
      correct: true,
      reasons: [
        { text: "寄託者は受取り前なら解除できるから", correct: true },
        { text: "受寄者の承諾がなければ解除できないから", correct: false },
        { text: "解除しても賠償は一切生じないから", correct: false },
      ],
      explanation:
        "受取り前の解除はできますが、損害は賠償します。根拠: 657条の2第1項",
    },
    {
      segments: [
        "Bは、寄託物の保管に当たって受け取った金銭その他の物を、Aに引き渡さなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "委任の受取物引渡しの規定を準用するから", correct: true },
        { text: "受け取った物はBが取得できるから", correct: false },
        { text: "報酬の代わりに保持できるから", correct: false },
      ],
      explanation:
        "保管中に受け取った金銭や物は、寄託者に引き渡します。根拠: 665条・646条1項",
    },
    {
      segments: [
        "金銭の預金契約で返還の時期を定めた場合、",
        "受寄者は、その時期が来るまで返還をすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受寄者は時期の定めがあっても返還できるから", correct: true },
        { text: "返還の時期は寄託者にも守る義務がないから", correct: false },
        { text: "裁判所の許可があれば返還できるから", correct: false },
      ],
      explanation:
        "預金の受寄者は、返還時期の定めがあっても、いつでも返還できます。時期前の返還で寄託者に損害があれば賠償します。根拠: 666条3項・591条2項・3項",
    },
  ],
};
