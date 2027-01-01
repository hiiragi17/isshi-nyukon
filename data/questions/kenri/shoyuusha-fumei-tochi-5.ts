import type { Question } from "@/types";

/** q708 所有者不明土地・管理不全土地(民法264条の11〜264条の14)。Issue #1302 */
export const shoyuushaFumeiTochi5: Question = {
  id: "q708",
  topicId: "q131",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q708 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "所有者不明土地・管理不全土地",
  law: "民法264条の11〜264条の14",
  scenario:
    "管理不全土地・建物の管理人に関して判定せよ。",
  lesson: [
    "管理不全土地管理人は、所有者のために善管注意義務を負う(264条の11)。費用と報酬は、土地の所有者の負担(264条の13第2項)。",
    "管理不全建物にも、建物ごとの管理命令がある(264条の14)。",
  ],
  choices: [
    {
      segments: [
        "管理不全土地管理人は、管理不全土地等の所有者のために、善良な管理者の注意をもって、その権限を行使しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "所有者のために善管注意義務を負うから", correct: true },
        { text: "利害関係人のためだけに行使するから", correct: false },
        { text: "自己の財産と同じ注意で足りるから", correct: false },
      ],
      explanation:
        "管理人は、所有者のために善管注意をもって権限を使います。根拠: 264条の11第1項",
    },
    {
      segments: [
        "管理不全土地管理人による管理不全土地等の管理に必要な費用と報酬は、その所有者の負担となる。",
      ],
      correct: true,
      reasons: [
        { text: "費用と報酬は所有者の負担と定められているから", correct: true },
        { text: "利害関係人の負担となるから", correct: false },
        { text: "国庫の負担となるから", correct: false },
      ],
      explanation:
        "費用と報酬は、土地の所有者が負担します。根拠: 264条の13第2項",
    },
    {
      segments: [
        "管理不全土地管理人は、正当な事由があるときは、裁判所の許可を得て、辞任することができる。",
      ],
      correct: true,
      reasons: [
        { text: "辞任には正当な事由と裁判所の許可が必要だから", correct: true },
        { text: "許可なく辞任できるから", correct: false },
        { text: "辞任は一切できないから", correct: false },
      ],
      explanation:
        "辞任には、正当な事由と裁判所の許可が必要です。根拠: 264条の12第2項",
    },
    {
      segments: [
        "管理不全建物管理命令の効力は、",
        "建物の敷地の利用に関する借地権には及ばない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "敷地に関する権利にも及ぶから", correct: true },
        { text: "建物内の動産にも及ばないから", correct: false },
        { text: "建物だけに限られるから", correct: false },
      ],
      explanation:
        "建物を持つための借地権にも、命令の効力が及びます。根拠: 264条の14第2項",
    },
  ],
};
