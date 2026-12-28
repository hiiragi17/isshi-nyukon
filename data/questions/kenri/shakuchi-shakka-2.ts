import type { Question } from "@/types";

/** q355 建物賃貸借の更新・解約と対抗力(借地借家法26条〜28条・31条)。Issue #848 */
export const shakuchiShakka2: Question = {
  id: "q355",
  topicId: "q20",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「#992はtrueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q355 参照",
  },
  lawVersion: {
    revisionId: "403AC0000000090_20230614_505AC0000000053",
    verifiedAgainst: "2023-06-14",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 を asof=2026-04-01 で取得すると 2023-06-14 施行の版が返るため、基準日時点の内容はこの版と一致する。",
  },
  category: "権利関係(民法)",
  topic: "建物賃貸借の更新・解約と対抗力",
  law: "借地借家法26条〜28条・31条",
  scenario:
    "Aは、Bに、自分の建物を期間を2年と定めて賃貸し、引き渡した(定期建物賃貸借ではない)。",
  lesson: [
    "更新と解約。期間満了の1年前から6か月前までに更新拒絶などの通知をしないと、同じ条件で更新したとみなす。更新後は期間の定めがない(26条1項)。賃貸人の解約申入れでは、6か月で終了する(27条1項)。",
    "正当事由と対抗力。賃貸人の更新拒絶の通知や解約申入れには、正当の事由が必要(28条)。建物の賃貸借は、登記がなくても引渡しがあれば、その後に物権を取得した者に効力を生じる(31条)。",
  ],
  choices: [
    {
      segments: [
        "期間の満了の1年前から6月前までの間に、AもBも相手方に更新をしない旨の通知などをしなかったときは、従前の契約と同一の条件で契約を更新したものとみなされるが、その期間は定めがないものとなる。",
      ],
      correct: true,
      reasons: [
        { text: "通知がなければ同じ条件で更新とみなされ、期間は定めがないものになるから", correct: true },
        { text: "更新後の期間も、当然に2年となるから", correct: false },
        { text: "通知がなければ、契約は期間の満了で終了するから", correct: false },
      ],
      explanation:
        "その通り。条件は同じで、期間だけ定めがなくなります(借地借家法26条1項)。",
    },
    {
      segments: [
        "Aによる更新をしない旨の通知は、正当の事由があると認められる場合でなければ、することができない。",
      ],
      correct: true,
      reasons: [
        { text: "賃貸人からの更新拒絶の通知には、正当の事由が必要だから", correct: true },
        { text: "6か月前までに通知すれば、理由は要らないから", correct: false },
        { text: "正当の事由が必要なのは、賃借人からの通知だから", correct: false },
      ],
      explanation:
        "その通り。貸主からの拒絶には正当事由が必要です(借地借家法28条)。",
    },
    {
      segments: [
        "期間の定めがない建物賃貸借となった後に、Aが正当の事由のある解約の申入れをした場合、",
        "その賃貸借は、申入れの日から3月を経過することによって終了する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "賃貸人からの解約申入れでは、6月を経過することで終了するから", correct: true },
        { text: "建物の賃貸借は、解約申入れから3月で終了するから", correct: false },
        { text: "解約の申入れをした日に、直ちに終了するから", correct: false },
      ],
      explanation:
        "誤り。貸主からの解約は6か月で終了します(借地借家法27条1項)。",
    },
    {
      segments: [
        "Bは、賃借権の登記がなくても、建物の引渡しを受けていれば、その後にAから建物を買い受けたCに対して、賃借権を対抗することができる。",
      ],
      correct: true,
      reasons: [
        { text: "建物の引渡しがあれば、その後の物権取得者に効力を生じるから", correct: true },
        { text: "登記がなければ、買主には対抗できないから", correct: false },
        { text: "対抗するには、Cの承諾が必要だから", correct: false },
      ],
      explanation:
        "その通り。引渡しが対抗の手段になります(借地借家法31条)。",
    },
  ],
};
