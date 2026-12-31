import type { Question } from "@/types";

/** q627 追認の効力と取消権の期間(民法122条・124条・126条)。Issue #1196 */
export const torikeshiTsuinin5: Question = {
  id: "q627",
  topicId: "q327",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q627 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "追認の効力と取消権の期間",
  law: "民法122条・124条・126条",
  scenario:
    "取り消すことができる行為の追認と取消権の期間に関して、次の記述を判定せよ。",
  lesson: [
    "追認。取消権者が追認すると、以後取り消せない(122条)。原因の状況が消滅し、取消権を知った後にする。法定代理人などが追認する場合は、状況の消滅を待たなくてよい(124条)。",
    "期間。取消権は、追認できる時から5年間行使しないと時効消滅。行為の時から20年でも同じ(126条)。",
  ],
  choices: [
    {
      segments: [
        "法定代理人が未成年者の行為を追認する場合は、未成年という状況が消滅する前でも、追認をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "法定代理人の追認は状況の消滅を待たないから", correct: true },
        { text: "成年になるまで追認できないから", correct: false },
        { text: "本人の同意が要るから", correct: false },
      ],
      explanation:
        "その通り(124条2項1号)。",
    },
    {
      segments: [
        "取り消すことができる行為をした時から20年が経過した場合でも、",
        "追認をすることができる時から5年が経過していなければ、取消権は消滅しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "行為の時から20年で消滅するから", correct: true },
        { text: "5年の起算が優先するから", correct: false },
        { text: "除斥がないから", correct: false },
      ],
      explanation:
        "誤り。行為の時から20年を経過しても取消権は消滅します(126条)。",
    },
    {
      segments: [
        "被保佐人が、保佐人の同意を得て、自己の行為を追認する場合には、",
        "行為能力の制限がなくなるまで、追認の効力は生じない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "同意を得れば能力の回復を待たないから", correct: true },
        { text: "能力回復が常に必要だから", correct: false },
        { text: "保佐人しか追認できないから", correct: false },
      ],
      explanation:
        "誤り。同意を得て追認するときは、状況の消滅を待つ必要はありません(124条2項2号)。",
    },
    {
      segments: [
        "取消権者が取り消すことができる行為を追認した場合でも、",
        "取消しの期間内であれば、後から取り消すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "追認後は取り消せないから", correct: true },
        { text: "5年以内なら取り消せるから", correct: false },
        { text: "追認は撤回できるから", correct: false },
      ],
      explanation:
        "誤り。追認した後は、取り消すことができません(122条)。",
    },
  ],
};
