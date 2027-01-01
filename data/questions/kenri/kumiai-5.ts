import type { Question } from "@/types";

/** q743 組合(民法668条・670条の2・672条・676条・679条)。Issue #1408 */
export const kumiai5: Question = {
  id: "q743",
  topicId: "q284",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q743 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "組合",
  law: "民法668条・670条の2・672条・676条・679条",
  scenario:
    "A・B・Cが出資して組合を作った場合に関して判定せよ。",
  lesson: [
    "組合財産は総組合員の共有(668条)。清算前は分割を求められない(676条3項)。死亡・破産・後見開始・除名は脱退事由(679条)。",
  ],
  choices: [
    {
      segments: [
        "各組合員の出資その他の組合財産は、総組合員の共有に属する。",
      ],
      correct: true,
      reasons: [
        { text: "組合財産は組合員の共有だから", correct: true },
        { text: "組合という法人のものになるから", correct: false },
        { text: "出資した人だけのものだから", correct: false },
      ],
      explanation:
        "組合財産は、総組合員の共有です。根拠: 668条",
    },
    {
      segments: [
        "組合員は、組合財産である債権について、自分の持分の権利を単独で行使することができない。",
      ],
      correct: true,
      reasons: [
        { text: "持分の債権を単独で行使できないから", correct: true },
        { text: "持分に応じて各自が行使できるから", correct: false },
        { text: "過半数の同意で単独行使できるから", correct: false },
      ],
      explanation:
        "組合財産の債権は、持分だけを一人で行使できません。根拠: 676条2項",
    },
    {
      segments: [
        "組合員Bが破産手続開始の決定を受けたときは、Bは組合から脱退する。",
      ],
      correct: true,
      reasons: [
        { text: "破産手続開始は脱退事由だから", correct: true },
        { text: "破産しても組合員のままだから", correct: false },
        { text: "他の全員の同意があって脱退するから", correct: false },
      ],
      explanation:
        "破産手続開始の決定は、脱退事由です。根拠: 679条2号",
    },
    {
      segments: [
        "組合契約で業務の執行を委任された組合員は、",
        "正当な事由がなくても、他の組合員の過半数の一致で解任できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "正当な事由があり、他の組合員の一致が必要だから", correct: true },
        { text: "本人の同意なしには解任できないから", correct: false },
        { text: "いつでも自由に解任できるから", correct: false },
      ],
      explanation:
        "解任には、正当な事由と他の組合員の一致が必要です。根拠: 672条2項",
    },
  ],
};
