import type { Question } from "@/types";

/** q669 親権と利益相反(民法824条・826条・827条)。Issue #1302 */
export const shinkenRiekiSouhan5: Question = {
  id: "q669",
  topicId: "q282",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q669 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "親権と利益相反",
  law: "民法824条・826条・827条",
  scenario:
    "Aは、未成年の子B・Cの親権者である。子の財産管理と利益相反に関して判定せよ。",
  lesson: [
    "財産管理と代表。親権者は子の財産を管理し代表する。子の行為を目的とする債務を生じる場合は子の同意が必要(824条・827条)。",
    "利益相反。親と子、または子同士の利益が相反する行為は、特別代理人の選任を家庭裁判所に請求する(826条)。",
  ],
  choices: [
    {
      segments: [
        "Aは、自分の借金の担保としてBの土地に抵当権を設定する場合、Bのための特別代理人の選任を家庭裁判所に請求しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "親と子の利益が相反する行為だから", correct: true },
        { text: "親権者は子の財産を自由に処分できるから", correct: false },
        { text: "特別代理人は子の同意があれば不要だから", correct: false },
      ],
      explanation:
        "親の借金のために子の財産を担保にするのは利益相反です。根拠: 826条1項",
    },
    {
      segments: [
        "Aは、自分のためにする行為と同じように、",
        "善良な管理者の注意をもって、Bの財産を管理しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "自己のためにするのと同一の注意で足りるから", correct: true },
        { text: "注意義務は一切ないから", correct: false },
        { text: "専門家の水準の注意が必要だから", correct: false },
      ],
      explanation:
        "親権者の注意は、自分の物と同じ程度で足ります。根拠: 827条",
    },
    {
      segments: [
        "Aが、Bに仕事を請け負わせるなど、Bの行為を目的とする債務を生ずる契約をBに代わって結ぶ場合、",
        "Bの同意は必要ない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "子の行為を目的とする債務は本人の同意が必要だから", correct: true },
        { text: "親権者は子の意思に関係なく代表できるから", correct: false },
        { text: "同意が必要なのは成年の子だけだから", correct: false },
      ],
      explanation:
        "子が自分で働く義務を負う契約は、子の同意が必要です。根拠: 824条ただし書",
    },
    {
      segments: [
        "Aが、BとCの間で利益が相反する行為を子の代理としてする場合、",
        "BとCの両方をAがまとめて代理することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "子同士の利益相反は一方に特別代理人が必要だから", correct: true },
        { text: "親は子全員を代理できるから", correct: false },
        { text: "子同士の行為は利益相反にあたらないから", correct: false },
      ],
      explanation:
        "子同士の利益が相反するときは、一方に特別代理人が必要です。根拠: 826条2項",
    },
  ],
};
