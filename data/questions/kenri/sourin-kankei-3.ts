import type { Question } from "@/types";

/** q333 相隣関係(境界線付近の建築。民法234条・235条・236条)。Issue #848 */
export const sourinKankei3: Question = {
  id: "q333",
  topicId: "q125",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「Trueにしてレビュー通過後にマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q333 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相隣関係",
  law: "民法234条・235条・236条",
  scenario:
    "Aの甲土地(宅地)の隣のBの乙土地で、Bが建物を建てようとしている。",
  lesson: [
    "距離と中止の請求。建物を築造するには、境界線から50cm以上の距離を保つ。違反して建築しようとする者には、中止や変更をさせることができる。ただし、建築に着手した時から1年を経過し、又は建物が完成した後は、損害賠償の請求だけになる(234条)。",
    "目隠し。境界線から1m未満の距離に、他人の宅地を見通せる窓や縁側(ベランダを含む)を設ける者は、目隠しを付ける(235条1項)。これらと異なる慣習があるときは、慣習に従う(236条)。",
  ],
  choices: [
    {
      segments: [
        "別段の慣習がない場合、Bは、建物を築造するにあたり、",
        "境界線から30センチメートルの距離を保てば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "建物を築造するには、境界線から50センチメートル以上の距離を保たなければならないから", correct: true },
        { text: "建物と境界線との距離には、法律上の定めがないから", correct: false },
        { text: "建物は、境界線から1メートル以上離さなければならないから", correct: false },
      ],
      explanation:
        "誤り。原則は50cm以上です(民法234条1項)。",
    },
    {
      segments: [
        "Bが距離の制限に違反して建築した建物が完成した後でも、",
        "Aは、Bに建物の変更をさせることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "建物が完成した後は、損害賠償の請求のみができるから", correct: true },
        { text: "違反建築は、いつでも中止や変更を求めることができるから", correct: false },
        { text: "建物が完成した後は、損害賠償も含めて何も請求できないから", correct: false },
      ],
      explanation:
        "誤り。着手から1年が過ぎるか、建物が完成した後は、損害賠償の請求だけです(民法234条2項)。",
    },
    {
      segments: [
        "Bが境界線から1メートル未満の距離に、甲土地を見通すことのできる窓を設ける場合、別段の慣習がなければ、目隠しを付けなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "境界線から1メートル未満の距離で他人の宅地を見通せる窓を設ける者は、目隠しを付けなければならないから", correct: true },
        { text: "窓の向きは所有者の自由で、目隠しを付ける義務はないから", correct: false },
        { text: "目隠しが必要なのは、境界線から50センチメートル未満の窓に限られるから", correct: false },
      ],
      explanation:
        "その通り。1m未満で隣の宅地を見通せる窓には、目隠しが必要です(民法235条1項)。",
    },
    {
      segments: [
        "建物の距離について、民法と異なる慣習がある場合でも、",
        "民法の定めが優先する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "民法234条・235条と異なる慣習があるときは、その慣習に従うから", correct: true },
        { text: "慣習は法律より常に下位で、効力を持たないから", correct: false },
        { text: "慣習に従えるのは、当事者が書面で合意した場合に限られるから", correct: false },
      ],
      explanation:
        "誤り。異なる慣習があれば、慣習に従います(民法236条)。",
    },
  ],
};
