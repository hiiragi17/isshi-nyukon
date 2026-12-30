import type { Question } from "@/types";

/** q421 不動産取得税(地方税法73条の2・73条の7・73条の17)。Issue #848 */
export const fudousanShutokuzei3: Question = {
  id: "q421",
  topicId: "q27",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q421 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000226_20260401_508AC0000000002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "不動産取得税",
  law: "地方税法73条の2・73条の7・73条の17",
  scenario:
    "不動産取得税に関する次の記述を判定せよ。",
  lesson: [
    "だれに。不動産の所在する道府県が、取得者に課する。家屋の改築で価格が増えた場合は、取得とみなす(73条の2)。",
    "非課税と徴収。相続、法人の合併などによる取得には課さない(73条の7)。徴収は普通徴収による(73条の17)。",
  ],
  choices: [
    {
      segments: [
        "不動産取得税は、不動産の取得に対し、その不動産が所在する道府県において、取得者に課する。",
      ],
      correct: true,
      reasons: [
        { text: "所在する道府県が、取得者に課する税だから", correct: true },
        { text: "市町村が、所有者に毎年課する税だから", correct: false },
        { text: "国が、売主に課する税だから", correct: false },
      ],
      explanation:
        "その通り(73条の2第1項)。",
    },
    {
      segments: [
        "不動産取得税の徴収は、普通徴収の方法による。",
      ],
      correct: true,
      reasons: [
        { text: "納税通知書を交付して徴収するから", correct: true },
        { text: "納税者が自分で申告して納める方式だから", correct: false },
        { text: "売主が代金から天引きして納めるから", correct: false },
      ],
      explanation:
        "その通り(73条の17第1項)。",
    },
    {
      segments: [
        "法人の合併によって不動産を取得した場合、不動産取得税は課されない。",
      ],
      correct: true,
      reasons: [
        { text: "合併による取得は、非課税だから", correct: true },
        { text: "法人の取得は、すべて非課税だから", correct: false },
        { text: "合併は、不動産の取得に当たる課税対象だから", correct: false },
      ],
      explanation:
        "その通り(73条の7第2号)。",
    },
    {
      segments: [
        "家屋を改築して、その家屋の価格が増加した場合でも、",
        "不動産取得税は課されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "価格が増えた改築は、家屋の取得とみなされるから", correct: true },
        { text: "改築は、建築確認がなければ非課税だから", correct: false },
        { text: "課税されるのは、新築の場合だけだから", correct: false },
      ],
      explanation:
        "誤り。取得とみなして課税されます(73条の2第3項)。",
    },
  ],
};
