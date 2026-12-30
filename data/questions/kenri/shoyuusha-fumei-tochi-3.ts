import type { Question } from "@/types";

/** q461 所有者不明建物管理命令(民法264条の4・264条の5・264条の7・264条の8)。Issue #1096 */
export const shoyuushaFumeiTochi3: Question = {
  id: "q461",
  topicId: "q131",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「今日（12/30、日本時間の24時まで）は、q455〜q459（PR #1114）のあとも、返事を待たずに5問ずつ続けて進めてください。各回とも原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージします。子イシューは #1096 の下に作ってください。24時を過ぎたら新しい5問は始めないでください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q461 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "所有者不明建物管理命令",
  law: "民法264条の4・264条の5・264条の7・264条の8",
  scenario:
    "所有者を知ることができない建物(区分所有建物ではないもの)について、次の記述を判定せよ。",
  lesson: [
    "命令と管理人。所有者やその所在が分からない建物は、必要があると認めるとき、裁判所が利害関係人の請求で管理命令を出し、管理人を選任する(264条の8第1項・4項)。土地の管理人の規定が準用される(5項)。",
    "管理人の立場。対象の建物等に関する訴えは管理人が原告又は被告になる(264条の4)。所有者のために善良な管理者の注意で権限を行使する(264条の5)。管理の費用と報酬は所有者の負担(264条の7第2項)。",
  ],
  choices: [
    {
      segments: [
        "裁判所は、所有者を知ることができない建物について、必要があると認めるときは、利害関係人の請求により、所有者不明建物管理人による管理を命ずる処分をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "利害関係人の請求で、裁判所が管理命令を出せるから", correct: true },
        { text: "建物には、所有者不明の管理制度がないから", correct: false },
        { text: "命令を出すのは、市町村長だから", correct: false },
      ],
      explanation:
        "その通り(264条の8第1項)。",
    },
    {
      segments: [
        "所有者不明建物管理命令が発せられた場合には、その対象の建物等に関する訴えについては、所有者不明建物管理人を原告又は被告とする。",
      ],
      correct: true,
      reasons: [
        { text: "対象の建物等の訴えは、管理人が原告又は被告になるから", correct: true },
        { text: "訴えは、行方の分からない所有者を相手にするしかないから", correct: false },
        { text: "管理命令の後は、訴えを起こせなくなるから", correct: false },
      ],
      explanation:
        "その通り(264条の8第5項・264条の4)。",
    },
    {
      segments: [
        "所有者不明建物管理人は、所有者不明建物等の所有者のために、善良な管理者の注意をもって、その権限を行使しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "管理人は、所有者のために善管注意で権限を行使するから", correct: true },
        { text: "管理人は、請求した利害関係人のためだけに動くから", correct: false },
        { text: "管理人は、自己の財産と同じ注意で足りるから", correct: false },
      ],
      explanation:
        "その通り(264条の8第5項・264条の5第1項)。",
    },
    {
      segments: [
        "所有者不明建物管理人による建物等の管理に必要な費用及び報酬は、",
        "国庫の負担となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "費用と報酬は、建物等の所有者の負担だから", correct: true },
        { text: "費用と報酬は、管理人が自分で負担するから", correct: false },
        { text: "費用と報酬は、建物がある市町村の負担だから", correct: false },
      ],
      explanation:
        "誤り。所有者の負担です(264条の7第2項)。",
    },
  ],
};
