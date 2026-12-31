import type { Question } from "@/types";

/** q567 借地権の対抗力と建物の買取り・譲渡の許可(借地借家法10条・13条・19条)。Issue #1196 */
export const shakuchi4: Question = {
  id: "q567",
  topicId: "q70",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q567 参照",
  },
  lawVersion: {
    revisionId: "403AC0000000090_20230614_505AC0000000053",
    verifiedAgainst: "2023-06-14",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2023-06-14)が基準日と一致しないため checked とする。",
  },
  category: "権利関係(民法)",
  topic: "借地権の対抗力と建物の買取り・譲渡の許可",
  law: "借地借家法10条・13条・19条",
  scenario:
    "地主Aから土地を借りた借地権者Bに関して、次の記述を判定せよ。",
  lesson: [
    "対抗力と買取り。借地権は登記がなくても、土地の上に借地権者自身の名義で登記された建物を所有すれば第三者に対抗できる(10条1項。家族など他人名義の登記では足りない、というのが判例)。期間が満了して更新がないときは、建物などを時価で買い取るよう請求できる(13条1項)。",
    "譲渡の許可。地主に不利となるおそれがないのに承諾しないとき、裁判所は借地権者の申立てで承諾に代わる許可ができ、条件の変更や財産上の給付を条件にできる。期間内に地主自身が譲受けの申立てもできる(19条1項・3項)。",
  ],
  choices: [
    {
      segments: [
        "Bが土地の上にB名義で登記された建物を所有しているときは、借地権の登記がなくても、Bは、借地権を第三者に対抗することができる。",
      ],
      correct: true,
      reasons: [
        { text: "自己名義で登記された建物を所有すれば対抗できるから", correct: true },
        { text: "借地権の登記がなければ、対抗できないから", correct: false },
        { text: "建物の登記は、関係がないから", correct: false },
      ],
      explanation:
        "その通り(10条1項)。",
    },
    {
      segments: [
        "借地権の存続期間が満了して、契約の更新がないときでも、",
        "Bは、Aに対して、建物を時価で買い取るよう請求することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "建物の買取りを請求できるから", correct: true },
        { text: "建物は、当然にAのものになるから", correct: false },
        { text: "建物は、収去しなければならないから", correct: false },
      ],
      explanation:
        "誤り。時価で買い取るべきことを請求できます(13条1項)。",
    },
    {
      segments: [
        "Bが裁判所に承諾に代わる許可を申し立てた場合に、",
        "Aは、自ら建物の譲渡と賃借権の譲渡を受ける旨の申立てをすることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "Aは、自ら譲り受ける旨を申し立てることができるから", correct: true },
        { text: "申立てができるのは、譲受人だけだから", correct: false },
        { text: "自ら譲り受けることは、禁止されているから", correct: false },
      ],
      explanation:
        "誤り。裁判所が定める期間内に申し立てることができます(19条3項)。",
    },
    {
      segments: [
        "裁判所が承諾に代わる許可を与える場合、",
        "その許可を、財産上の給付に係らせることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "財産上の給付を条件とすることもできるから", correct: true },
        { text: "許可には、条件を付けられないから", correct: false },
        { text: "給付を受けるのは、国だから", correct: false },
      ],
      explanation:
        "誤り。当事者間の利益の衡平を図るため必要があるときは、財産上の給付に係らせることができます(19条1項)。",
    },
  ],
};
