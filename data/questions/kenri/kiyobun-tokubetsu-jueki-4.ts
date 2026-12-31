import type { Question } from "@/types";

/** q651 寄与分・特別受益(民法903条・904条の2・1050条)。Issue #1302 */
export const kiyobunTokubetsuJueki4: Question = {
  id: "q651",
  topicId: "q273",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q651 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "寄与分・特別受益",
  law: "民法903条・904条の2・1050条",
  scenario:
    "Aが死亡し、子B・Cが相続人である。特別受益と寄与分に関して判定せよ。",
  lesson: [
    "特別受益と寄与分。生前贈与などは相続財産に持ち戻して計算し、特別の寄与は寄与分として上乗せする(903条1項・904条の2第1項)。",
    "特別寄与料。相続人でない親族の無償の療養看護などは、相続人に金銭を請求できる。家庭裁判所への請求には期間制限がある(1050条1項・2項)。",
  ],
  choices: [
    {
      segments: [
        "Bが生計の資本としてAから贈与を受けていた場合、相続分の計算では、相続開始の時の財産の価額にその贈与の価額を加えたものを相続財産とみなす。",
      ],
      correct: true,
      reasons: [
        { text: "特別受益は持ち戻して計算するから", correct: true },
        { text: "贈与は相続と無関係だから", correct: false },
        { text: "贈与額は相続財産から差し引くだけだから", correct: false },
      ],
      explanation:
        "生前の生計の贈与は、相続財産に加えて計算します。根拠: 903条1項",
    },
    {
      segments: [
        "Aの事業に無償で労務を提供して財産の増加に特別の寄与をしたBの寄与分は、",
        "協議が調わないときは、家庭裁判所に請求しても定めることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "家庭裁判所が定めることができるから", correct: true },
        { text: "寄与分は協議以外で決められないから", correct: false },
        { text: "寄与分は法定の割合で自動的に決まるから", correct: false },
      ],
      explanation:
        "話し合いがまとまらなければ、家庭裁判所が定めます。根拠: 904条の2第2項",
    },
    {
      segments: [
        "相続人でない親族の特別寄与料について、家庭裁判所への請求は、",
        "相続の開始から3年以内であれば、いつでもすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相続の開始及び相続人を知った時から6か月か、相続開始から1年で打ち切られるから", correct: true },
        { text: "相続開始から10年以内ならできるから", correct: false },
        { text: "期間の定めはないから", correct: false },
      ],
      explanation:
        "知ってから6か月、または相続開始から1年が過ぎると請求できません。根拠: 1050条2項ただし書",
    },
    {
      segments: [
        "相続人が数人ある場合に、相続人でない親族の特別寄与料を負担する額は、",
        "各相続人の相続分にかかわらず、人数で均等に割った額になる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "各相続人の相続分を乗じた額を負担するから", correct: true },
        { text: "相続財産を最も多く取得した相続人が全額を負担するから", correct: false },
        { text: "相続人は負担せず、相続財産から先に支払うから", correct: false },
      ],
      explanation:
        "特別寄与料は、各相続人が相続分の割合で負担します。根拠: 1050条5項",
    },
  ],
};
