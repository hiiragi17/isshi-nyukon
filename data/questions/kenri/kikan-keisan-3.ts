import type { Question } from "@/types";

/** q475 期間の計算(別段の定め・満了)(民法138条・140条・141条・143条)。Issue #1096 */
export const kikanKeisan3: Question = {
  id: "q475",
  topicId: "q208",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q475 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "期間の計算(別段の定め・満了)",
  law: "民法138条・140条・141条・143条",
  scenario:
    "期間の計算について、次の記述を判定せよ。期間の末日は、日曜日・国民の祝日その他の休日に当たらないものとする。",
  lesson: [
    "原則との関係。期間の計算方法は、法令や裁判上の命令に特別の定めがある場合、法律行為に別段の定めがある場合を除き、民法の規定に従う(138条)。",
    "起算と満了。日・週・月・年の期間は初日を算入しないが、午前零時から始まるときは算入する(140条)。期間は末日の終了で満了する(141条)。週・月・年は暦に従い、初めから起算しないときは応当日の前日に満了する(143条)。",
  ],
  choices: [
    {
      segments: [
        "日、週、月又は年によって期間を定めた場合において、その期間が午前零時から始まるときは、期間の初日を算入する。",
      ],
      correct: true,
      reasons: [
        { text: "午前零時から始まれば、初日は丸1日あるから", correct: true },
        { text: "期間の初日は、どんな場合も算入しないから", correct: false },
        { text: "初日を算入するのは、時間で定めた場合だけだから", correct: false },
      ],
      explanation:
        "その通り(140条ただし書)。",
    },
    {
      segments: [
        "期間の計算方法について、法律行為に別段の定めがある場合でも、",
        "必ず民法の期間の計算の規定に従う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "法律行為に別段の定めがあれば、それによるから", correct: true },
        { text: "期間の計算は、当事者が一切決められないから", correct: false },
        { text: "別段の定めは、裁判所の許可がなければ無効だから", correct: false },
      ],
      explanation:
        "誤り。別段の定めが優先します(138条)。",
    },
    {
      segments: [
        "日、週、月又は年によって期間を定めたときは、期間は、",
        "その末日の開始の時に満了する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期間は、末日が終了した時に満了するから", correct: true },
        { text: "期間は、末日の正午に満了するから", correct: false },
        { text: "期間は、末日の前日の終了で満了するから", correct: false },
      ],
      explanation:
        "誤り。末日の終了で満了します(141条)。",
    },
    {
      segments: [
        "6月15日の午後3時に、その時から1週間という期間を定めた場合、その期間は、",
        "6月21日の終了をもって満了する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "6月16日から起算し、応当日の前日の22日に満了するから", correct: true },
        { text: "初日の15日を算入するので、20日に満了するから", correct: false },
        { text: "時刻を基準にして、22日の午後3時に満了するから", correct: false },
      ],
      explanation:
        "誤り。6月22日の終了で満了します(140条・143条2項)。",
    },
  ],
};
