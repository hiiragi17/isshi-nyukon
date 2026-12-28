import type { Question } from "@/types";

/** q269 違反建築物の是正と応急仮設建築物(○3つ) */
export const ihanKenchiku: Question = {
  id: "q269",
  topicId: "q47",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #877)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q269",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "法令上の制限",
  topic: "建築確認",
  law: "建築基準法9条・85条",
  scenario: "建築基準法の違反建築物と仮設建築物に関する次の記述を判定せよ。",
  lesson: [
    "特定行政庁は、違反建築物の所有者や占有者などに、除却や使用禁止などを命じられる。",
    "命じる前には、通知書を交付して、意見書と証拠を出す機会を与える。",
    "緊急の必要があれば、手続を省いて仮に使用禁止などを命じられる。",
    "応急仮設建築物を工事完了後3か月を超えて残すには許可が要る(期限前に申請して処分がまだなら、処分まで残せる)。",
  ],
  choices: [
    {
      segments: [
        "特定行政庁は、建築基準法令に違反した建築物の占有者に対しても、",
        "相当の猶予期限を付けて、使用禁止などの是正措置を命ずることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "命令の相手には、所有者や管理者のほか占有者も含まれるから",
          correct: true,
        },
        {
          text: "命令できる相手は、建築主だけだから",
          correct: false,
        },
        {
          text: "使用禁止を命じられるのは、裁判所だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。占有者も相手になります(9条1項)。",
    },
    {
      segments: [
        "特定行政庁は、緊急の必要がある場合には、",
        "意見書を出す機会などの手続によらないで、仮に使用禁止の命令をすることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "緊急のときは、仮の命令ができると定められているから",
          correct: true,
        },
        {
          text: "どんな場合も、意見の聴取を先にしなければならないから",
          correct: false,
        },
        {
          text: "仮の命令には、裁判所の許可が必要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。命令を受けた者は意見の聴取を請求できます(9条7項・8項)。",
    },
    {
      segments: [
        "特定行政庁が違反是正の措置を命じようとする場合は、原則として、あらかじめ、",
        "意見書と有利な証拠を提出する機会を与えなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "命令の前に、相手の言い分を聞く手続があるから",
          correct: true,
        },
        {
          text: "命令は、事前の通知なしにするのが原則だから",
          correct: false,
        },
        {
          text: "機会を与えるのは、相手が法人の場合だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。通知書を交付して機会を与えます(9条2項)。",
    },
    {
      segments: [
        "非常災害の応急仮設建築物を建築した者は、",
        "工事完了後6か月までは、許可を受けずにその建築物を存続させることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "3か月を超えて存続させるには、原則として許可が必要だから",
          correct: true,
        },
        {
          text: "応急仮設建築物は、期間の制限なく残せるから",
          correct: false,
        },
        {
          text: "工事の完了と同時に、許可が必要になるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。3か月を超えて残すには許可が要ります。期限前に申請して処分がまだなら、処分まで残せます(85条3項)。",
    },
  ],
};
