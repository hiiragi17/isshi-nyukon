import type { Question } from "@/types";

/** q646 保証協会(弁済業務保証金)(宅建業法64条の4・64条の9・64条の10)。Issue #1302 */
export const hoshouKyoukai6: Question = {
  id: "q646",
  topicId: "q32",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q646 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "保証協会(弁済業務保証金)",
  law: "宅建業法64条の4・64条の9・64条の10",
  scenario:
    "宅地建物取引業保証協会の社員である業者に関して、次の記述を判定せよ。",
  lesson: [
    "加入。一の保証協会の社員は他の協会の社員になれない(64条の4)。加入しようとする者は加入の日までに分担金を納付する(64条の9)。",
    "増設と還付。事務所を新設したら2週間以内に分担金を納付。還付充当金の通知を受けたら2週間以内に納付し、怠ると地位を失う(64条の9・64条の10)。",
  ],
  choices: [
    {
      segments: [
        "一の保証協会の社員である者は、他の保証協会の社員となることができない。",
      ],
      correct: true,
      reasons: [
        { text: "重ねて加入できないから", correct: true },
        { text: "事務所ごとに別の協会に入れるから", correct: false },
        { text: "協会の承認があれば可能だから", correct: false },
      ],
      explanation:
        "加入できる協会は一つだけです。根拠: 64条の4第1項",
    },
    {
      segments: [
        "保証協会に加入しようとする業者は、",
        "加入の日から2週間以内に、弁済業務保証金分担金を納付すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "加入する日までに納付するから", correct: true },
        { text: "2週間の猶予があるから", correct: false },
        { text: "供託所に納付すればよいから", correct: false },
      ],
      explanation:
        "分担金は、加入しようとする日までに納めます。根拠: 64条の9第1項",
    },
    {
      segments: [
        "社員が、分担金を納付した後に新たに事務所を設置した場合、",
        "その日から1か月以内に、追加の分担金を納付すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "2週間以内に納付する必要があるから", correct: true },
        { text: "1か月の猶予があるから", correct: false },
        { text: "年度末にまとめて納付するから", correct: false },
      ],
      explanation:
        "事務所を増やしたら2週間以内に追加で納めます。根拠: 64条の9第2項",
    },
    {
      segments: [
        "社員が、還付充当金を納付すべき旨の通知を受けた日から2週間以内に納付しない場合、",
        "その社員の地位を失うことはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期間内に納付しないと地位を失うから", correct: true },
        { text: "催告がないと失わないから", correct: false },
        { text: "指示処分で足りるから", correct: false },
      ],
      explanation:
        "期限内に納めないと、社員の地位を失います。根拠: 64条の10第3項",
    },
  ],
};
