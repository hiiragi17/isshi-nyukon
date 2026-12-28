import type { Question } from "@/types";

/** q312 取消し・解除の効果と第三者(○3つ) */
export const bukkenHendo2: Question = {
  id: "q312",
  topicId: "q21",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #929)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。解除後の第三者の扱い(肢4)は最判昭35.11.29 の判決原文を AI が取得して見比べた。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q312",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "物権変動と登記(取消し・解除と第三者)",
  law: "民法121条・177条・545条",
  scenario: "Aは、自己所有の甲土地をBに売った。その後の取消し又は解除に関する次の記述を判定せよ。",
  lesson: [
    "取り消された行為は、初めから無効であったものとみなす。",
    "解除した当事者は原状回復の義務を負うが、第三者の権利は害せない。",
    "解除で金銭を返すときは、受領の時から利息を付す。",
    "解除の後に現れた第三者とは対抗関係になり、売主は登記をしなければ対抗できない(判例)。",
  ],
  choices: [
    {
      segments: [
        "AがBとの売買契約を取り消した場合、",
        "その売買契約は、初めから無効であったものとみなされる。",
      ],
      correct: true,
      reasons: [
        {
          text: "取り消された行為は、初めから無効とみなされるから",
          correct: true,
        },
        {
          text: "取消しの効力は、取消しの時から将来に向かって生じるから",
          correct: false,
        },
        {
          text: "取り消しても、契約は有効なままだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(121条)。",
    },
    {
      segments: [
        "AがBの債務不履行を理由に売買契約を解除した場合、各当事者は相手方を原状に復させる義務を負うが、",
        "第三者の権利を害することはできない。",
      ],
      correct: true,
      reasons: [
        {
          text: "解除の原状回復は、第三者の権利を害せないと定められているから",
          correct: true,
        },
        {
          text: "解除すれば、第三者の権利も当然に消えるから",
          correct: false,
        },
        {
          text: "解除した当事者には、原状回復の義務がないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(545条1項)。",
    },
    {
      segments: [
        "AがBとの売買契約を解除し、受け取った代金をBに返還する場合には、",
        "その受領の時から利息を付さなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "解除で金銭を返すときは、受領の時から利息を付すと定められているから",
          correct: true,
        },
        {
          text: "利息は、解除の意思表示をした時から付ければ足りるから",
          correct: false,
        },
        {
          text: "解除で返すのは元本だけで、利息は付けなくてよいから",
          correct: false,
        },
      ],
      explanation:
        "その通り(545条2項)。",
    },
    {
      segments: [
        "AがBとの売買契約を解除した後に、BがCに甲土地を売り、Cが先に登記を備えた場合でも、",
        "Aは、Cに対して甲土地の所有権を対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "解除後の第三者とは対抗関係になり、先に登記を備えた方が優先するから",
          correct: true,
        },
        {
          text: "解除した者は、登記がなくても第三者に対抗できるから",
          correct: false,
        },
        {
          text: "解除後の売買は、当然に無効になるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。先に登記を備えたCが優先します(177条・判例)。",
    },
  ],
};
