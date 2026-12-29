import type { Question } from "@/types";

/** q366 期間の起算と満了(民法140条〜143条)。Issue #848 */
export const kikanKeisan2: Question = {
  id: "q366",
  topicId: "q208",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「Trueにしてレビュー問題なければマージして次」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q366 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "期間の起算と満了",
  law: "民法140条〜143条",
  scenario:
    "期間の数え方を考える。法令や法律行為に別段の定めはないものとする。",
  lesson: [
    "初日と満了。日・週・月・年で定めた期間は、午前0時から始まるときを除き、初日を数えない(140条)。期間は、末日の終了で満了する(141条)。",
    "休日と暦。末日が日曜日や祝日などの休日で、その日に取引をしない慣習があるときに限り、翌日に満了する(142条)。月や年の初めから数えないときは、応当する日の前日に満了する。応当する日がなければ、その月の末日(143条2項)。",
  ],
  choices: [
    {
      segments: [
        "4月1日の午前10時に、その時から10日間という期間を定め、4月11日が日曜日その他の休日でない場合、その期間は、4月11日の終了をもって満了する。",
      ],
      correct: true,
      reasons: [
        { text: "初日は数えず、4月2日から10日目の4月11日の終了で満了するから", correct: true },
        { text: "初日の4月1日から数えるので、4月10日の終了で満了するから", correct: false },
        { text: "午前10時から数えるので、4月11日の午前10時に満了するから", correct: false },
      ],
      explanation:
        "その通り。4月2日から数えて10日目が4月11日です(民法140条・141条)。",
    },
    {
      segments: [
        "月の初めから起算しないで月によって期間を定めたときは、その期間は、原則として、最後の月においてその起算日に応当する日の前日に満了する。",
      ],
      correct: true,
      reasons: [
        { text: "起算日に応当する日の前日に満了すると定められているから", correct: true },
        { text: "起算日に応当する日の終了で満了すると定められているから", correct: false },
        { text: "月の途中から数える期間は、最後の月の末日に満了するから", correct: false },
      ],
      explanation:
        "その通り。応当する日の前日が末日です(民法143条2項)。",
    },
    {
      segments: [
        "月によって定めた期間を月の初めから起算しない場合で、最後の月に応当する日がないときは、",
        "その期間は、翌月の初日に満了する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "応当する日がないときは、その月の末日に満了するから", correct: true },
        { text: "応当する日がないときは、前の月の末日に満了するから", correct: false },
        { text: "応当する日がないときは、期間の定めが無効になるから", correct: false },
      ],
      explanation:
        "誤り。その月の末日に満了します(民法143条2項ただし書)。",
    },
    {
      segments: [
        "期間の末日が国民の祝日に当たる場合でも、その日に取引をしない慣習がないときは、期間は翌日に延びない。",
      ],
      correct: true,
      reasons: [
        { text: "翌日に満了するのは、取引をしない慣習がある場合に限られるから", correct: true },
        { text: "祝日が末日なら、慣習に関係なく必ず翌日に満了するから", correct: false },
        { text: "祝日が末日なら、期間は前日に満了するから", correct: false },
      ],
      explanation:
        "その通り。慣習がなければ、その日に満了します(民法141条・142条)。",
    },
  ],
};
