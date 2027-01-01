import type { Question } from "@/types";

/** q720 事後届出(国土利用計画法23条・24条・27条の2)。Issue #1302 */
export const kokudoTodokede6: Question = {
  id: "q720",
  topicId: "q8",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q720 参照",
  },
  lawVersion: {
    revisionId: "349AC1000000092_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-01)が基準日と一致しないため checked とする。",
  },
  category: "法令上の制限",
  topic: "事後届出",
  law: "国土利用計画法23条・24条・27条の2",
  scenario:
    "国土利用計画法の事後届出に関して判定せよ。",
  lesson: [
    "事後届出は、権利を取得する人が、契約の日から2週間以内に市町村長を経由して知事へ(23条1項)。",
    "勧告は利用目的の変更について、原則3週間以内(24条1項・2項)。",
  ],
  choices: [
    {
      segments: [
        "事後届出をした者に対する土地の利用目的の変更の勧告は、原則として、届出があった日から起算して3週間以内にしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "勧告の期限は原則3週間だから", correct: true },
        { text: "勧告の期限は6週間だから", correct: false },
        { text: "勧告に期限はないから", correct: false },
      ],
      explanation:
        "勧告は原則3週間以内です。合理的な理由があれば3週間の範囲で延長できます。根拠: 24条2項・3項",
    },
    {
      segments: [
        "土地売買等の契約を締結した場合の事後届出は、",
        "譲渡人と権利取得者が、共同して行わなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出をするのは権利取得者だから", correct: true },
        { text: "届出をするのは譲渡人だから", correct: false },
        { text: "仲介した宅建業者が届け出るから", correct: false },
      ],
      explanation:
        "届け出るのは、権利の移転や設定を受ける人です。根拠: 23条1項",
    },
    {
      segments: [
        "事後届出は、契約を締結した日から起算して",
        "6週間以内にしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期限は契約の日から2週間以内だから", correct: true },
        { text: "期限は3週間以内だから", correct: false },
        { text: "期限は引渡しの日から2週間以内だから", correct: false },
      ],
      explanation:
        "契約を締結した日から2週間以内です。根拠: 23条1項",
    },
    {
      segments: [
        "都道府県知事は、事後届出をした者に対し、",
        "土地の利用目的について必要な助言をすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "知事は利用目的の助言ができるから", correct: true },
        { text: "助言は市町村長がするから", correct: false },
        { text: "勧告をした場合だけ助言できるから", correct: false },
      ],
      explanation:
        "知事は、利用目的について必要な助言ができます。根拠: 27条の2",
    },
  ],
};
