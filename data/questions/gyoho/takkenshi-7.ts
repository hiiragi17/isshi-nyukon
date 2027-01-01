import type { Question } from "@/types";

/** q778 宅建士(登録・宅建士証)(宅建業法15条・15条の2・15条の3・17条)。Issue #1408 */
export const takkenshi7: Question = {
  id: "q778",
  topicId: "q16",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q778 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建士(登録・宅建士証)",
  law: "宅建業法15条・15条の2・15条の3・17条",
  scenario:
    "宅地建物取引士の業務上の義務と試験の不正受験に関して判定せよ。",
  lesson: [
    "宅建士は公正誠実に事務を行い、関連業務の従事者と連携する。信用や品位を害する行為はせず、知識と能力の維持向上に努める。不正受験者は、合格の取消しや3年以内の受験禁止の対象になる(17条)。",
  ],
  choices: [
    {
      segments: [
        "宅建士は、宅地建物取引業の業務に関連する業務に従事する者との連携に努めなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "関連業務の従事者との連携は努力義務だから", correct: true },
        { text: "連携は義務づけられていないから", correct: false },
        { text: "連携は宅建業者だけの義務だから", correct: false },
      ],
      explanation:
        "関連する業務の従事者との連携に努めます。根拠: 15条",
    },
    {
      segments: [
        "都道府県知事は、不正の手段によって試験を受けた者に対して、合格の決定を取り消すことができる。",
      ],
      correct: true,
      reasons: [
        { text: "不正受験は合格の取消しの対象だから", correct: true },
        { text: "合格の取消しは裁判所がするから", correct: false },
        { text: "合格後は取り消せないから", correct: false },
      ],
      explanation:
        "不正な手段で受験した者は、合格を取り消されることがあります。根拠: 17条1項",
    },
    {
      segments: [
        "都道府県知事は、不正の手段で試験を受けて処分を受けた者について、情状により、3年以内の期間を定めて受験できないものとすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "受験禁止の期間は3年以内で定めるから", correct: true },
        { text: "期間は必ず5年だから", correct: false },
        { text: "受験の禁止はできないから", correct: false },
      ],
      explanation:
        "受験を禁止できる期間は、3年以内です。根拠: 17条3項",
    },
    {
      segments: [
        "宅建士の信用又は品位を害する行為の禁止は、",
        "宅建業の業務に従事していないときの行為には、およばないことが法律に明記されている。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "禁止の規定に業務中に限る定めはないから", correct: true },
        { text: "私的な行為は明文で除外されているから", correct: false },
        { text: "専任の宅建士だけに適用されるから", correct: false },
      ],
      explanation:
        "15条の2は、業務中の行為に限るとは定めていません。根拠: 15条の2",
    },
  ],
};
