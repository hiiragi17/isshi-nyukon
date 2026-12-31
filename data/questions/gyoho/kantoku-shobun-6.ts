import type { Question } from "@/types";

/** q649 監督処分・罰則(宅建業法65条・66条)。Issue #1302 */
export const kantokuShobun6: Question = {
  id: "q649",
  topicId: "q34",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q649 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "監督処分・罰則",
  law: "宅建業法65条・66条",
  scenario:
    "宅地建物取引業者に対する監督処分に関して、次の記述を判定せよ。",
  lesson: [
    "指示と停止。免許権者は指示処分、または1年以内の業務停止を命じることができる(65条1項・2項)。区域内で業務を行う他県の業者には知事も指示や停止ができる(65条3項・4項)。",
    "取消し。免許を受けてから1年以内に事業を開始しないとき、不正の手段で免許を受けたときなどは、免許を取り消さなければならない(66条1項)。",
  ],
  choices: [
    {
      segments: [
        "免許権者は、業者が指示に従わないときは、1年以内の期間を定めて、業務の全部又は一部の停止を命ずることができる。",
      ],
      correct: true,
      reasons: [
        { text: "指示違反は停止事由だから", correct: true },
        { text: "直ちに取消しだから", correct: false },
        { text: "停止は2年以内だから", correct: false },
      ],
      explanation:
        "指示に従わないと、業務停止の対象です。根拠: 65条2項3号",
    },
    {
      segments: [
        "甲県知事は、乙県知事の免許を受けた業者が甲県内の業務で取引の公正を害する行為をしても、",
        "指示をすることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "区域内の業務には知事も指示できるから", correct: true },
        { text: "免許権者だけができるから", correct: false },
        { text: "大臣の指示が必要だから", correct: false },
      ],
      explanation:
        "業務地の知事も、指示処分ができます。根拠: 65条3項",
    },
    {
      segments: [
        "免許権者は、業者が不正の手段により免許を受けたときは、",
        "情状に応じて、免許を取り消すことができるにとどまる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "必ず取り消さなければならないから", correct: true },
        { text: "任意の取消しだから", correct: false },
        { text: "指示処分が先だから", correct: false },
      ],
      explanation:
        "不正取得は、必ず取消しです。根拠: 66条1項8号",
    },
    {
      segments: [
        "免許を受けてから1年以内に事業を開始しない業者については、",
        "免許権者は、業務の停止を命ずることができるにとどまる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "免許を取り消さなければならないから", correct: true },
        { text: "指示で足りるから", correct: false },
        { text: "停止が限度だから", correct: false },
      ],
      explanation:
        "1年以内に始めないと、免許は必ず取り消されます。根拠: 66条1項6号",
    },
  ],
};
