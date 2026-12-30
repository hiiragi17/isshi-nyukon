import type { Question } from "@/types";

/** q441 物権変動と登記(取消し・解除と第三者)(民法121条の2・122条・126条・545条)。Issue #848 */
export const bukkenHendo3: Question = {
  id: "q441",
  topicId: "q21",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の5問 q440〜q444 を進めてください。これまでと同じく原文を確認して verified: true にし、レビューが通ったらマージまでお願いします。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q441 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "物権変動と登記(取消し・解除と第三者)",
  law: "民法121条の2・122条・126条・545条",
  scenario:
    "AはBに甲土地を売り、引き渡した。この売買契約の取消しと解除について、次の記述を判定せよ。",
  lesson: [
    "解除の後始末。解除すると互いに原状回復の義務を負う。金銭には受領の時からの利息、金銭以外の物には果実もつけて返す(545条1項〜3項)。解除しても損害賠償は請求できる(545条4項)。",
    "取消しの後始末と期限。取り消された行為は初めから無効となり、給付を受けた者は原状回復の義務を負う(121条・121条の2第1項)。取消権は追認できる時から5年、行為の時から20年で消滅する(126条)。",
  ],
  choices: [
    {
      segments: [
        "売買契約が解除され、金銭以外の物を返還するときは、その受領の時以後に生じた果実も返還しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "解除では、受領後の果実も返すから", correct: true },
        { text: "果実は、受け取った者のものになるから", correct: false },
        { text: "返すのは、解除の後に生じた果実だけだから", correct: false },
      ],
      explanation:
        "その通り(545条3項)。",
    },
    {
      segments: [
        "Aが、Bの債務不履行を理由に売買契約を解除した場合、",
        "Aは、Bに対して損害賠償を請求することができなくなる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "解除をしても、損害賠償は請求できるから", correct: true },
        { text: "解除と損害賠償は、一方しか選べないから", correct: false },
        { text: "解除すると、債務不履行がなかったことになるから", correct: false },
      ],
      explanation:
        "誤り。請求できます(545条4項)。",
    },
    {
      segments: [
        "Aが、Bの詐欺を理由に売買契約を取り消した場合、",
        "Bは、受け取った甲土地をAに返還する義務を負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "取消しで無効となり、原状回復の義務を負うから", correct: true },
        { text: "返還の義務は、解除の場合だけだから", correct: false },
        { text: "詐欺をした側には、返還の義務がないから", correct: false },
      ],
      explanation:
        "誤り。返還します(121条の2第1項)。",
    },
    {
      segments: [
        "AのBに対する詐欺による取消権は、追認をすることができる時から",
        "10年間行使しないときに、時効によって消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "追認できる時から5年で消滅するから", correct: true },
        { text: "取消権には、期間の制限がないから", correct: false },
        { text: "期間は、追認できる時から1年だから", correct: false },
      ],
      explanation:
        "誤り。5年です(126条)。",
    },
  ],
};
