import type { Question } from "@/types";

/** q454 請負・委任(民法637条・641条・645条・653条)。Issue #1096 */
export const ukeoiInin3: Question = {
  id: "q454",
  topicId: "q64",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「一肢入魂の次の5問 q450〜q454 を進めてください。原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージしてください。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q454 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "請負・委任",
  law: "民法637条・641条・645条・653条",
  scenario:
    "請負と委任について、次の記述を判定せよ。特別の合意はないものとする。",
  lesson: [
    "請負。完成前は、注文者はいつでも損害を賠償して解除できる(641条)。種類・品質の不適合は、知った時から1年以内に通知しないと追及できない。引渡し時に請負人が知っていたか、重大な過失で知らなかったときは別(637条)。",
    "委任。受任者は、委任者の請求があればいつでも処理の状況を報告し、終了後は遅滞なく経過と結果を報告する(645条)。委任は、委任者又は受任者の死亡で終了する(653条1号)。",
  ],
  choices: [
    {
      segments: [
        "受任者は、委任者の請求があるときは、いつでも委任事務の処理の状況を報告し、委任が終了した後は、遅滞なくその経過及び結果を報告しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "受任者には、請求時と終了後の報告の義務があるから", correct: true },
        { text: "報告の義務は、有償の委任に限られるから", correct: false },
        { text: "報告は、委任が終了した後に一度すれば足りるから", correct: false },
      ],
      explanation:
        "その通り(645条)。",
    },
    {
      segments: [
        "請負人が仕事を完成しない間、注文者は、",
        "損害を賠償しなくても、いつでも契約を解除することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "完成前の解除には、損害の賠償が必要だから", correct: true },
        { text: "注文者は、完成前には解除できないから", correct: false },
        { text: "解除には、請負人の同意が必要だから", correct: false },
      ],
      explanation:
        "誤り。賠償して解除します(641条)。",
    },
    {
      segments: [
        "注文者が品質の不適合を知った時から1年以内に通知せず、請負人が引渡しの時に不適合を知らず重大な過失もない場合でも、注文者は、",
        "その不適合を理由に損害賠償を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "1年以内に通知しないと、不適合を理由に請求できないから", correct: true },
        { text: "通知の期間は、引渡しから3か月だから", correct: false },
        { text: "不適合を理由には、もともと損害賠償を請求できないから", correct: false },
      ],
      explanation:
        "誤り。請求できません(637条)。",
    },
    {
      segments: [
        "委任者が死亡しても、",
        "委任は終了せず、受任者は相続人のために委任事務を続けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "委任は、委任者の死亡で終了するから", correct: true },
        { text: "終了するのは、受任者が死亡したときだけだから", correct: false },
        { text: "委任者の地位は、当然に相続人に引き継がれるから", correct: false },
      ],
      explanation:
        "誤り。終了します(653条1号)。",
    },
  ],
};
