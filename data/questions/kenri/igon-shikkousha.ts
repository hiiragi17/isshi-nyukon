import type { Question } from "@/types";

/** q337 遺言執行者(民法1007条・1011条・1012条・1013条)。Issue #848 */
export const igonShikkousha: Question = {
  id: "q337",
  topicId: "q62",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q337 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "遺言・遺留分・配偶者居住権",
  law: "民法1007条・1012条・1013条",
  scenario:
    "Aは、甲土地をBに遺贈し、遺言執行者としてCを指定する有効な遺言をして、死亡した。Cは就職を承諾した。Aの相続人は子Dである。",
  lesson: [
    "任務。遺言執行者は、就職を承諾したら直ちに任務を行い、遅滞なく遺言の内容を相続人に通知する(1007条)。相続財産の目録を作って相続人に交付する(1011条)。執行に必要な一切の行為をする権利義務を持ち、遺言執行者がある場合、遺贈の履行は遺言執行者だけができる(1012条)。",
    "妨害行為の禁止。遺言執行者がある場合、相続人は、相続財産の処分など遺言の執行を妨げる行為ができない。違反した行為は無効。ただし、善意の第三者に対抗できない(1013条1項・2項)。",
  ],
  choices: [
    {
      segments: [
        "Cは、任務を開始したときは、遅滞なく、遺言の内容をDに通知しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "遺言執行者は、任務を開始したときは、遅滞なく遺言の内容を相続人に通知しなければならないから", correct: true },
        { text: "遺言の内容は、相続人には知らせてはならないから", correct: false },
        { text: "通知が必要なのは、相続人が請求した場合に限られるから", correct: false },
      ],
      explanation:
        "その通り。相続人への通知は義務です(民法1007条2項)。",
    },
    {
      segments: [
        "甲土地の遺贈の履行は、",
        "Cだけでなく、Dもすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "遺言執行者がある場合には、遺贈の履行は遺言執行者のみが行うことができるから", correct: true },
        { text: "遺贈の履行は、相続人のみが行うことができるから", correct: false },
        { text: "遺贈の履行には、家庭裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。遺言執行者がいれば、遺贈の履行ができるのは遺言執行者だけです(民法1012条2項)。",
    },
    {
      segments: [
        "Dが、遺言の執行を妨げて甲土地をEに売却した場合、",
        "Eが遺言執行者の存在を知らなくても、Dは、その無効をEに対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "違反した行為は無効だが、その無効は善意の第三者に対抗することができないから", correct: true },
        { text: "相続人の処分行為は、遺言執行者がいても常に有効だから", correct: false },
        { text: "違反した行為の無効は、悪意の第三者にも対抗できないから", correct: false },
      ],
      explanation:
        "誤り。事情を知らないEには、無効を主張できません(民法1013条2項ただし書)。",
    },
    {
      segments: [
        "Cは、遺言の内容を実現するため、相続財産の管理その他遺言の執行に必要な一切の行為をする権利義務を有する。",
      ],
      correct: true,
      reasons: [
        { text: "遺言執行者は、遺言の執行に必要な一切の行為をする権利義務を有するから", correct: true },
        { text: "遺言執行者の権限は、財産の保存行為に限られるから", correct: false },
        { text: "遺言執行者は、相続人全員の同意がなければ何もできないから", correct: false },
      ],
      explanation:
        "その通り。遺言の実現に必要な行為ができます(民法1012条1項)。",
    },
  ],
};
