import type { Question } from "@/types";

/** q271 詐害行為取消権の要件と期間(○1つ) */
export const sagaiKoui: Question = {
  id: "q271",
  topicId: "q271",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #880)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q271",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "詐害行為取消権",
  law: "民法424条・425条・426条",
  scenario: "債務者Bは、債権者Aを害することを知りながら、自分の土地をCに贈与した。次の記述を判定せよ。",
  lesson: [
    "債権者は、債務者が債権者を害すると知ってした行為の取消しを、裁判所に請求できる。",
    "受益者が、害することを知らなかったときは、取り消せない。",
    "債権は、取り消す行為より前の原因で生じたものであることが必要。",
    "訴えは、債務者が債権者を害すると知って行為をしたことを債権者が知った時から2年、行為の時から10年を過ぎると起こせない。",
  ],
  choices: [
    {
      segments: [
        "Cが、贈与の時にAを害することを知らなかったときは、",
        "Aは、この贈与の取消しを請求することができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "受益者が知らなかったときは、取り消せないから",
          correct: true,
        },
        {
          text: "受益者の事情は、取消しに関係がないから",
          correct: false,
        },
        {
          text: "贈与は、どんな場合も取り消せないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。善意の受益者は守られます(424条1項ただし書)。",
    },
    {
      segments: [
        "Aは、この贈与を取り消そうとする場合、",
        "裁判所に請求しなくても、Cに意思表示をするだけで取り消すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "取消しは、裁判所に請求しなければならないから",
          correct: true,
        },
        {
          text: "取消しは、Bに意思表示をしてするものだから",
          correct: false,
        },
        {
          text: "取消しは、公正証書でしなければならないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。訴えを起こして請求します(424条1項)。",
    },
    {
      segments: [
        "Aの債権が、贈与の後に初めて生じた原因に基づく場合でも、",
        "Aは、この贈与の取消しを請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "債権は、行為より前の原因で生じたものに限られるから",
          correct: true,
        },
        {
          text: "債権の発生の時期は、一切問われないから",
          correct: false,
        },
        {
          text: "取り消せるのは、登記のある債権だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。行為より後の原因の債権では取り消せません(424条3項)。",
    },
    {
      segments: [
        "取消しの訴えは、Aが詐害の事実を知らなくても、",
        "贈与の時から2年を過ぎると起こすことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "2年は知った時から数え、行為の時からは10年だから",
          correct: true,
        },
        {
          text: "訴えに、期間の制限はないから",
          correct: false,
        },
        {
          text: "行為の時から1年で、起こせなくなるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。2年は、債務者が害すると知って行為をしたことを債権者が知った時から数えます。10年は、知っていたかに関係なく行為の時から数えます(426条)。",
    },
  ],
};
