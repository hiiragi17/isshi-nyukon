import type { Question } from "@/types";

/** q335 相続人の不存在と特別縁故者(民法951条・952条・955条・958条の2・959条)。Issue #848 */
export const souzokuninFusonzai: Question = {
  id: "q335",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q335 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相続人の不存在と特別縁故者",
  law: "民法951条・952条・958条の2・959条",
  scenario:
    "Aが死亡したが、Aに相続人のあることが明らかでない。",
  lesson: [
    "手続。相続人のあることが明らかでないときは、相続財産は法人となる(951条)。家庭裁判所は、利害関係人又は検察官の請求で清算人を選任し、相続人は一定の期間内に権利を主張すべきと公告する。期間は6か月を下れない(952条)。相続人が明らかになれば、法人は成立しなかったものとみなす(955条)。",
    "特別縁故者と国庫。家庭裁判所は、生計を同じくしていた者や療養看護に努めた者などの請求で、清算後の財産を与えることができる。請求は公告の期間の満了後3か月以内(958条の2)。処分されなかった財産は国庫に帰属する(959条)。",
  ],
  choices: [
    {
      segments: [
        "Aの相続財産は、法人とされる。",
      ],
      correct: true,
      reasons: [
        { text: "相続人のあることが明らかでないときは、相続財産は法人とされるから", correct: true },
        { text: "相続人が明らかでない財産は、直ちに国庫に帰属するから", correct: false },
        { text: "相続人が明らかでない財産は、所有者のない財産として先に占有した者が取得するから", correct: false },
      ],
      explanation:
        "その通り。相続人がいるか分からない遺産は、法人になります(民法951条)。",
    },
    {
      segments: [
        "相続財産の清算人を選任した旨の公告で、相続人が権利を主張すべき期間は、",
        "3か月を下回らなければ足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "その期間は、6か月を下ることができないから", correct: true },
        { text: "期間の下限は法律に定められていないから", correct: false },
        { text: "期間は、1年を下ることができないから", correct: false },
      ],
      explanation:
        "誤り。6か月以上の期間が必要です(民法952条2項)。",
    },
    {
      segments: [
        "Aの療養看護に努めた者は、特別縁故者として、清算後に残る相続財産の分与を家庭裁判所に請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "療養看護に努めた者などの請求により、家庭裁判所は清算後の残存財産を与えることができるから", correct: true },
        { text: "相続財産の分与を請求できるのは、Aの親族に限られるから", correct: false },
        { text: "相続人でない者は、遺言がなければ財産を受け取る方法がないから", correct: false },
      ],
      explanation:
        "その通り。親族でなくても、療養看護に努めた人などは分与を請求できます(民法958条の2第1項)。",
    },
    {
      segments: [
        "特別縁故者による分与の請求は、",
        "相続の開始があったことを知った時から3か月以内にしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "請求は、相続人の権利主張の公告期間の満了後3か月以内にしなければならないから", correct: true },
        { text: "分与の請求には、期間の制限がないから", correct: false },
        { text: "請求の期限は、相続の開始から10年以内だから", correct: false },
      ],
      explanation:
        "誤り。起算点は、相続人を捜す公告の期間が終わった時です(民法958条の2第2項)。",
    },
  ],
};
