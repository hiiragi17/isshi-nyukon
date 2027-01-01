import type { Question } from "@/types";

/** q763 第三者のためにする契約(民法537条〜539条)。Issue #1408 */
export const daisanshaKeiyaku5: Question = {
  id: "q763",
  topicId: "q291",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q763 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "第三者のためにする契約",
  law: "民法537条〜539条",
  scenario:
    "AB間で、BがCに給付をすることを約した第三者のためにする契約に関して判定せよ。",
  lesson: [
    "第三者の権利は、債務者に利益を受ける意思を表示した時に発生する(537条3項)。発生後は、当事者は変更や消滅をさせられない(538条1項)。",
  ],
  choices: [
    {
      segments: [
        "契約の成立の時にCが設立前の法人で、現に存在しない場合でも、そのために契約の効力は妨げられない。",
      ],
      correct: true,
      reasons: [
        { text: "第三者が現に存在しなくても効力があるから", correct: true },
        { text: "受益者が存在しない契約は無効だから", correct: false },
        { text: "設立の登記まで効力が止まるから", correct: false },
      ],
      explanation:
        "成立時に第三者がいなくても、契約は有効です。根拠: 537条2項",
    },
    {
      segments: [
        "Cが利益を享受する意思を表示した後は、AとBが合意しても、Cの権利を変更することはできない。",
      ],
      correct: true,
      reasons: [
        { text: "権利の発生後は当事者が変更できないから", correct: true },
        { text: "当事者の合意があればいつでも変更できるから", correct: false },
        { text: "Aだけの意思で変更できるから", correct: false },
      ],
      explanation:
        "権利が発生した後は、当事者は変更や消滅をさせられません。根拠: 538条1項",
    },
    {
      segments: [
        "Cの権利が発生した後にBがCへの債務を履行しない場合、Aは、Cの承諾を得れば、解除の要件を満たすときに契約を解除できる。",
      ],
      correct: true,
      reasons: [
        { text: "第三者の承諾があれば解除できるから", correct: true },
        { text: "第三者の権利の発生後は一切解除できないから", correct: false },
        { text: "Cだけが解除できるから", correct: false },
      ],
      explanation:
        "承諾がなければ解除できませんが、承諾があれば解除できます。根拠: 538条2項",
    },
    {
      segments: [
        "Cは、利益を享受する意思を表示していなくても、",
        "Bに対して直接に給付を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "権利は意思表示の時に発生するから", correct: true },
        { text: "契約の成立の時に権利が生じるから", correct: false },
        { text: "Aの同意があれば請求できるから", correct: false },
      ],
      explanation:
        "意思を表示するまで、Cの権利は発生しません。根拠: 537条3項",
    },
  ],
};
