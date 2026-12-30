import type { Question } from "@/types";

/** q431 解除の方法と効果(民法540条・545条・547条・548条)。Issue #848 */
export const kaijoKouka3: Question = {
  id: "q431",
  topicId: "q328",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にしてレビューを通ったらマージまで進めてよい」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q431 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "解除の方法と効果",
  law: "民法540条・545条・547条・548条",
  scenario:
    "契約の解除に関する次の記述を判定せよ。",
  lesson: [
    "方法と原状回復。解除は相手方への意思表示でする。金銭以外の物を返すときは、受領の時以後の果実も返す(540条1項・545条3項)。",
    "解除権の消滅。期間の定めがなく、催告の期間内に解除の通知がないと消滅する。故意や過失で目的物を著しく損傷しても消滅するが、解除権があると知らなかったときは別(547条・548条)。",
  ],
  choices: [
    {
      segments: [
        "契約又は法律の規定により当事者の一方が解除権を有するときは、その解除は、相手方に対する意思表示によってする。",
      ],
      correct: true,
      reasons: [
        { text: "解除は、相手方への意思表示でするから", correct: true },
        { text: "解除には、裁判所の許可が必要だから", correct: false },
        { text: "解除は、意思表示をしなくても当然に生じるから", correct: false },
      ],
      explanation:
        "その通り(540条1項)。",
    },
    {
      segments: [
        "解除による原状回復として金銭以外の物を返還するときは、その受領の時以後に生じた果実をも返還しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "受領の時以後の果実も、返還の対象だから", correct: true },
        { text: "返すのは、物そのものだけだから", correct: false },
        { text: "果実は、解除の時より後のものだけ返すから", correct: false },
      ],
      explanation:
        "その通り(545条3項)。",
    },
    {
      segments: [
        "解除権を有する者が、その解除権を有することを知らずに、過失によって契約の目的物を著しく損傷した場合、解除権は消滅しない。",
      ],
      correct: true,
      reasons: [
        { text: "解除権を知らなかったときは、消滅しないから", correct: true },
        { text: "過失があれば、知らなくても消滅するから", correct: false },
        { text: "目的物を損傷しても、解除権は一切消滅しないから", correct: false },
      ],
      explanation:
        "その通り(548条ただし書)。",
    },
    {
      segments: [
        "解除権の行使に期間の定めがない場合に、相手方が相当の期間を定めて催告し、その期間内に解除の通知を受けないときは、",
        "解除したものとみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期間内に通知がないと、解除権は消滅するから", correct: true },
        { text: "催告をしても、解除権には何の影響もないから", correct: false },
        { text: "期間内に通知がないと、契約が無効になるから", correct: false },
      ],
      explanation:
        "誤り。解除権が消滅します(547条)。",
    },
  ],
};
