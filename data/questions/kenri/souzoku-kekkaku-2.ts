import type { Question } from "@/types";

/** q352 相続欠格と廃除の手続(民法891条・893条)。Issue #848 */
export const souzokuKekkaku2: Question = {
  id: "q352",
  topicId: "q294",
  addedAt: "2026-12-28",
  verified: false,
  source: {
    level: "unverified",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と見比べて作問した(AIの下書き照合。人は確認していない)。kenri-verification.md q352 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "権利関係(民法)",
  topic: "相続欠格と廃除の手続",
  law: "民法891条・893条",
  scenario:
    "被相続人Aの相続に関して、次の記述を判定せよ。",
  lesson: [
    "欠格。被相続人が殺されたことを知って告発・告訴しなかった者は欠格。ただし、是非の弁別がないときや、殺害者が自分の配偶者や直系血族のときは別。詐欺や強迫で遺言をさせた者なども欠格(891条)。",
    "遺言による廃除。遺言執行者は、遺言の効力が生じた後、遅滞なく家庭裁判所に請求する。廃除は、被相続人の死亡の時にさかのぼって効力を生じる(893条)。",
  ],
  choices: [
    {
      segments: [
        "Aが殺害されたことを知って告発しなかった相続人であっても、殺害者が自己の配偶者であったときは、そのことによっては相続人の資格を失わない。",
      ],
      correct: true,
      reasons: [
        { text: "殺害者が自己の配偶者や直系血族であったときは、欠格事由から除かれるから", correct: true },
        { text: "告発しなかった者は、例外なく相続人になれないから", correct: false },
        { text: "告発の有無は、相続人の資格に一切関係がないから", correct: false },
      ],
      explanation:
        "その通り。殺害者が自分の配偶者や直系血族だった場合は、この理由では欠格になりません(民法891条2号ただし書)。",
    },
    {
      segments: [
        "詐欺によって、Aに相続に関する遺言をさせた者は、相続人となることができない。",
      ],
      correct: true,
      reasons: [
        { text: "詐欺又は強迫で相続に関する遺言をさせた者は、欠格事由に当たるから", correct: true },
        { text: "欠格になるのは、遺言書を偽造した場合に限られるから", correct: false },
        { text: "詐欺の場合は、家庭裁判所の審判がなければ欠格にならないから", correct: false },
      ],
      explanation:
        "その通り。だまして遺言をさせた人は、相続できません(民法891条4号)。",
    },
    {
      segments: [
        "Aが遺言で推定相続人を廃除する意思を表示したときは、遺言執行者は、遺言が効力を生じた後、遅滞なく、廃除を家庭裁判所に請求しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "遺言による廃除は、遺言執行者が家庭裁判所に請求することになっているから", correct: true },
        { text: "遺言に書けば、請求をしなくても当然に廃除されるから", correct: false },
        { text: "請求をするのは、他の相続人に限られるから", correct: false },
      ],
      explanation:
        "その通り。手続をするのは遺言執行者です(民法893条)。",
    },
    {
      segments: [
        "遺言による廃除が認められた場合、",
        "その効力は、審判が確定した時から生ずる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "遺言による廃除は、被相続人の死亡の時にさかのぼって効力を生ずるから", correct: true },
        { text: "廃除の効力は、遺言書を作成した時から生ずるから", correct: false },
        { text: "廃除の効力は、遺言執行者が請求した時から生ずるから", correct: false },
      ],
      explanation:
        "誤り。死亡の時にさかのぼります(民法893条)。",
    },
  ],
};
