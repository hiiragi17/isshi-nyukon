import type { Question } from "@/types";

/** q387 清算人の選任と残った財産(民法951条・952条・958条・958条の2・959条)。Issue #848 */
export const souzokuninFusonzai2: Question = {
  id: "q387",
  topicId: "q335",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてレビュー通ったらマージして次へ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q387 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "清算人の選任と残った財産",
  law: "民法951条・952条・958条・958条の2・959条",
  scenario:
    "Aが死亡したが、Aに相続人のあることが明らかでない。",
  lesson: [
    "清算の手続。相続財産は法人になる(951条)。家庭裁判所は、利害関係人か検察官の請求で清算人を選び、公告する。相続人が権利を主張する期間は6か月以上(952条)。期間内に主張がないと、知られなかった相続債権者や受遺者なども権利を行使できない(958条)。",
    "残った財産。家庭裁判所は、相当と認めれば、生計を同じくしていた人、療養看護に努めた人などの請求で、全部か一部を与えることができる。請求は期間の満了後3か月以内(958条の2)。処分されなかった財産は国庫に帰属する(959条)。",
  ],
  choices: [
    {
      segments: [
        "相続財産の清算人は、利害関係人の請求があっても、",
        "検察官の請求がなければ、家庭裁判所が選任することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "利害関係人の請求だけでも、選任されるから", correct: true },
        { text: "清算人は、市町村長が選ぶものだから", correct: false },
        { text: "清算人は、相続債権者の多数決で選ぶから", correct: false },
      ],
      explanation:
        "誤り。利害関係人か検察官の請求で選任します(民法952条1項)。",
    },
    {
      segments: [
        "相続人の権利主張の公告期間内に相続人としての権利を主張する者がないときは、相続財産の清算人に知れなかった相続債権者は、その権利を行使することができない。",
      ],
      correct: true,
      reasons: [
        { text: "期間内に主張がなければ、知られなかった債権者も行使できないから", correct: true },
        { text: "知られなかった債権者は、いつでも行使できるから", correct: false },
        { text: "権利を失うのは、受遺者だけだから", correct: false },
      ],
      explanation:
        "その通り。期間の経過で行使できなくなります(民法958条)。",
    },
    {
      segments: [
        "Aと生計を同じくしていた者は、家庭裁判所が相当と認めても、",
        "残った相続財産の分与を受けることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "生計を同じくしていた人は、分与を受けられるから", correct: true },
        { text: "分与を受けられるのは、親族に限られるから", correct: false },
        { text: "残った財産は、分与せず債権者に配るから", correct: false },
      ],
      explanation:
        "誤り。家庭裁判所が相当と認めれば、特別の縁故がある人として分与を受けられます(民法958条の2第1項)。",
    },
    {
      segments: [
        "特別縁故者への分与などで処分されなかった相続財産は、",
        "Aの住所地の市町村に帰属する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "処分されなかった財産は、国庫に帰属するから", correct: true },
        { text: "処分されなかった財産は、清算人のものになるから", correct: false },
        { text: "処分されなかった財産は、持ち主がなくなるだけだから", correct: false },
      ],
      explanation:
        "誤り。国庫に帰属します(民法959条)。",
    },
  ],
};
