import type { Question } from "@/types";

/** q718 遊休土地(国土利用計画法28条・29条・30条・32条)。Issue #1302 */
export const yuukyuuTochi5: Question = {
  id: "q718",
  topicId: "q287",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q718 参照",
  },
  lawVersion: {
    revisionId: "349AC1000000092_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-01)が基準日と一致しないため checked とする。",
  },
  category: "法令上の制限",
  topic: "遊休土地",
  law: "国土利用計画法28条・29条・30条・32条",
  scenario:
    "国土利用計画法の遊休土地に関して判定せよ。",
  lesson: [
    "遊休土地の通知は、面積の要件のほか、所有者が取得してから2年経過などが要件(28条1項)。",
    "通知を受けた人は、6週間以内に利用・処分の計画を、市町村長を経由して知事に届け出る(29条1項)。",
  ],
  choices: [
    {
      segments: [
        "遊休土地である旨の通知を受けた者は、通知があった日から起算して6週間以内に、利用又は処分に関する計画を市町村長を経由して都道府県知事に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "6週間以内に市町村長経由で届け出るから", correct: true },
        { text: "2週間以内に届け出るから", correct: false },
        { text: "市町村長に届け出れば足りるから", correct: false },
      ],
      explanation:
        "6週間以内に、市町村長を経由して知事に届け出ます。根拠: 29条1項",
    },
    {
      segments: [
        "規制区域及び監視区域以外の区域のうち市街化区域では、遊休土地となる面積の要件は、一団の土地で",
        "5000平方メートル以上である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "市街化区域は2000㎡以上だから", correct: true },
        { text: "市街化区域は1000㎡以上だから", correct: false },
        { text: "市街化区域は1万㎡以上だから", correct: false },
      ],
      explanation:
        "市街化区域は2000㎡以上です。根拠: 28条1項1号ハ・23条2項1号",
    },
    {
      segments: [
        "遊休土地である旨の通知は、土地の所有者が当該土地を取得した後",
        "5年を経過していることが要件である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "要件は取得後2年の経過だから", correct: true },
        { text: "要件は取得後1年の経過だから", correct: false },
        { text: "取得の時期は問わないから", correct: false },
      ],
      explanation:
        "取得した後2年を経過していることが要件です。根拠: 28条1項2号",
    },
    {
      segments: [
        "都道府県知事は、遊休土地の計画を届け出た者に対し、",
        "土地の有効かつ適切な利用の促進に関して助言をすることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "知事は必要な助言ができるから", correct: true },
        { text: "助言は市町村長だけができるから", correct: false },
        { text: "勧告に従わない場合だけ助言できるから", correct: false },
      ],
      explanation:
        "知事は必要な助言ができます。根拠: 30条1項",
    },
  ],
};
