import type { Question } from "@/types";

/** q300 印紙税の納付方法と過怠税(○1つ) */
export const inshizeiNoufu: Question = {
  id: "q300",
  topicId: "q29",
  addedAt: "2026-12-27",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #915)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「いっしそのように続けて」(別セッションのカードで許可された「#920 を確認して true にし、レビューが通ったらマージ」)で verified: true にした。人は原文を確認していない。記録は docs/verification/zei-verification.md の q300",
  },
  lawVersion: {
    revisionId: "342AC0000000023_20260401_507AC0000000052",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "税・その他",
  topic: "印紙税",
  law: "印紙税法3条・8条・20条",
  scenario: "印紙税の納付に関する次の記述を判定せよ。",
  lesson: [
    "印紙税は、原則として、課税文書の作成の時までに印紙をはって納め、文書と印紙の彩紋にかけて消印する。",
    "作成の時までに納めなかったときの過怠税は、原則として本来の税額の3倍(税額とその2倍の合計)。合計が1,000円未満なら、原則として1,000円。",
    "印紙を消さなかったときは、消されていない印紙の額面金額の過怠税(1,000円未満なら1,000円)。",
    "2人以上で共同して作成した文書は、連帯して納める。",
  ],
  choices: [
    {
      segments: [
        "印紙税を印紙のはり付けによって納付する場合には、",
        "課税文書と印紙の彩紋とにかけて、判明に印紙を消さなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "印紙は、文書と彩紋にかけて消すと定められているから",
          correct: true,
        },
        {
          text: "印紙は、はるだけで納付が完了し、消印は任意だから",
          correct: false,
        },
        {
          text: "消印は、税務署に提出する文書にだけ必要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(8条2項)。",
    },
    {
      segments: [
        "課税文書の作成の時までに印紙税を納付せず、税務調査でそれが判明した場合の過怠税は、",
        "納付しなかった印紙税の額と同じ額にとどまる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "過怠税は、原則として納付しなかった税額とその2倍の合計額だから",
          correct: true,
        },
        {
          text: "過怠税は、納付しなかった税額と同じ額だから",
          correct: false,
        },
        {
          text: "印紙税には、過怠税の定めがないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。本来の税額の3倍が原則で、1,000円未満なら1,000円です(20条1項・4項)。",
    },
    {
      segments: [
        "印紙をはったが消さなかった場合でも、印紙はそろっているので、",
        "過怠税が徴収されることはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "消されていない印紙の額面金額を基に、過怠税が徴収されるから",
          correct: true,
        },
        {
          text: "印紙がはられていれば、消印の有無は問われないから",
          correct: false,
        },
        {
          text: "消印をしないと、契約が無効になるだけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。消していない印紙の額面金額が過怠税になり、1,000円未満なら1,000円です(20条3項・4項)。",
    },
    {
      segments: [
        "一つの課税文書を2人が共同して作成した場合、各作成者は、",
        "印紙税の半分ずつを納付する義務を負うだけである。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "共同して作成した者は、連帯して納税義務を負うから",
          correct: true,
        },
        {
          text: "共同作成の場合は、人数で割った額を納めるから",
          correct: false,
        },
        {
          text: "共同作成の場合は、先に署名した者だけが納めるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。連帯して納める義務があります(3条2項)。",
    },
  ],
};
