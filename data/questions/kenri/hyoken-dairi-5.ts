import type { Question } from "@/types";

/** q657 表見代理・復代理(民法104条・110条・112条)。Issue #1302 */
export const hyokenDairi5: Question = {
  id: "q657",
  topicId: "q63",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q657 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "表見代理・復代理",
  law: "民法104条・110条・112条",
  scenario:
    "Aは、Bに代理権を与えていた。表見代理と復代理に関して判定せよ。",
  lesson: [
    "復代理。委任による代理人は、本人の許諾かやむを得ない事由がなければ復代理人を選べない(104条)。",
    "表見代理。権限外の行為や代理権の消滅後の行為は、相手方が正当な理由などを備えれば本人が責任を負う(110条・112条)。",
  ],
  choices: [
    {
      segments: [
        "Aから土地の賃貸の代理権を与えられたBが、権限を越えてその土地を売却した場合、相手方CにBの権限があると信ずべき正当な理由があれば、Aは責任を負う。",
      ],
      correct: true,
      reasons: [
        { text: "権限外の行為の表見代理が成立するから", correct: true },
        { text: "代理権を超える行為は常に無効だから", correct: false },
        { text: "Cが善意なら過失があっても成立するから", correct: false },
      ],
      explanation:
        "正当な理由があれば、権限外の行為でも本人が責任を負います。根拠: 110条",
    },
    {
      segments: [
        "委任による代理人であるBは、",
        "Aの許諾がなくても、やむを得ない事由がなくても、自由に復代理人を選任することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "委任による代理人の復任は許諾かやむを得ない事由が必要だから", correct: true },
        { text: "代理人は自己の責任でいつでも復代理人を選べるから", correct: false },
        { text: "復代理人の選任はどの代理人もできないから", correct: false },
      ],
      explanation:
        "任意代理人は、許諾かやむを得ない事由が必要です。根拠: 104条",
    },
    {
      segments: [
        "Aが与えた代理権が消滅した後、Bがその範囲内の行為をCとした場合、Cが消滅を知らなくても、過失によって知らなかったときは、",
        "Aは、その行為について責任を負う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相手方に過失があれば消滅後の表見代理は成立しないから", correct: true },
        { text: "消滅後の行為は善意悪意を問わず本人に帰属するから", correct: false },
        { text: "過失があってもCが善意なら成立するから", correct: false },
      ],
      explanation:
        "知らなかったことに過失があれば、本人は責任を負いません。根拠: 112条1項ただし書",
    },
    {
      segments: [
        "Aが与えた代理権が消滅した後、Bが代理権の範囲外の行為をCとした場合、Cが消滅を知らないことに過失がなくても、代理権があると信ずべき正当な理由がないときは、",
        "Aは、その行為について責任を負う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "消滅後の権限外行為は正当な理由が必要だから", correct: true },
        { text: "消滅の事実を知らなければ理由は問わないから", correct: false },
        { text: "消滅後の権限外行為は常に本人に帰属するから", correct: false },
      ],
      explanation:
        "消滅後の権限外行為は、正当な理由がなければ本人は責任を負いません。根拠: 112条2項",
    },
  ],
};
