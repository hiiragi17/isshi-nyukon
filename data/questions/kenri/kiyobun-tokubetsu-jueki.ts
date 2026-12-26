import type { Question } from "@/types";

/** q273 特別受益・寄与分・特別寄与料(○1つ) */
export const kiyobun: Question = {
  id: "q273",
  topicId: "q273",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #882)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q273",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "寄与分・特別受益",
  law: "民法903条・904条の2・1050条",
  scenario: "相続分の調整に関する次の記述を判定せよ。",
  lesson: [
    "遺贈や、婚姻・養子縁組・生計の資本としての贈与を受けた相続人は、原則としてその分だけ取り分が減る(被相続人が別の意思を示せば、それに従う)。",
    "財産の維持や増加に特別の貢献をした相続人には、寄与分が認められる。",
    "寄与分は、まず相続人の協議で決め、調わなければ家庭裁判所が定める。",
    "相続人でない親族が、無償の看護などで財産の維持・増加に特別の寄与をしたときは、特別寄与料を請求できる(相続を放棄した人や相続権を失った人は除く)。",
  ],
  choices: [
    {
      segments: [
        "婚姻期間が20年以上の夫婦の一方が、他の一方に居住用の建物を贈与したときは、",
        "特別受益として計算に含めない意思を表示したものと推定される。",
      ],
      correct: true,
      reasons: [
        {
          text: "長年の配偶者を守るため、そう推定されるから",
          correct: true,
        },
        {
          text: "配偶者への贈与は、必ず相続分から引かれるから",
          correct: false,
        },
        {
          text: "推定されるのは、子への贈与だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。配偶者の取り分が減らないようにします(903条4項)。",
    },
    {
      segments: [
        "寄与分は、共同相続人の協議がまとまらない場合でも、",
        "家庭裁判所が定めることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "協議が調わないときは、家庭裁判所が定めるから",
          correct: true,
        },
        {
          text: "寄与分は、遺言でしか決められないから",
          correct: false,
        },
        {
          text: "寄与分は、市町村長が定めるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。寄与した人の請求で家庭裁判所が定めます(904条の2第2項)。",
    },
    {
      segments: [
        "無償の療養看護で、被相続人の財産の維持に特別の寄与をした相続人でない親族(相続を放棄した人などを除く)は、",
        "遺産分割の協議に参加して、相続分を取得する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "相続分ではなく、相続人に金銭の支払を請求できるから",
          correct: true,
        },
        {
          text: "親族の看護には、何の請求も認められないから",
          correct: false,
        },
        {
          text: "看護をした親族は、相続人とみなされるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。特別寄与料という金銭を請求します(1050条1項)。",
    },
    {
      segments: [
        "相続人でない親族の特別寄与料について家庭裁判所に処分を請求できる期間は、",
        "制限が定められていない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "知った時から6か月、相続開始から1年という制限があるから",
          correct: true,
        },
        {
          text: "期間は、相続開始から10年と定められているから",
          correct: false,
        },
        {
          text: "期間は、遺産分割が終わるまでと定められているから",
          correct: false,
        },
      ],
      explanation:
        "誤り。短い期間の制限があります(1050条2項ただし書)。",
    },
  ],
};
