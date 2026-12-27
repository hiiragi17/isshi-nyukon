import type { Question } from "@/types";

/** q312 取消し・解除の効果と第三者(○3つ) */
export const bukkenHendo2: Question = {
  id: "q312",
  topicId: "q21",
  verified: false,
  source: {
    level: "unverified",
    note: "新規追加(Issue #929)。2026-12-27 に AI が一次ソースの原文を取得して下書き照合した。記録は docs/verification/kenri-verification.md の q312",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "権利関係(民法)",
  topic: "物権変動と登記(取消し・解除と第三者)",
  law: "民法121条・177条・545条",
  scenario: "Aは、自己所有の甲土地をBに売った。その後の取消し又は解除に関する次の記述を判定せよ。",
  lesson: [
    "取り消された行為は、初めから無効であったものとみなす。",
    "解除した当事者は原状回復の義務を負うが、第三者の権利は害せない。",
    "取消しや解除の後に現れた第三者とは対抗関係になり、先に登記を備えた方が優先する(判例)。",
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
        "AがBとの売買契約を取り消した後に、BがCに甲土地を売った場合、Aは、Cより先に登記を回復しなければ、",
        "Cに対して甲土地の所有権を対抗することができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "取消し後の第三者とは、登記の先後で優劣が決まるから",
          correct: true,
        },
        {
          text: "取消し後の第三者には、登記がなくても常に対抗できるから",
          correct: false,
        },
        {
          text: "取消し後の第三者は、常にAに優先するから",
          correct: false,
        },
      ],
      explanation:
        "その通り。取消し後の第三者とは対抗関係になります(177条・判例)。",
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
