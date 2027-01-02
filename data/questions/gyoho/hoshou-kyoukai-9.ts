import type { Question } from "@/types";

/** q863 保証協会(弁済業務保証金)(宅建業法64条の9)。Issue #1516 */
export const hoshouKyoukai9: Question = {
  id: "q863",
  topicId: "q32",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q863 参照",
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
  law: "宅建業法64条の9",
  scenario:
    "保証協会の社員の弁済業務保証金分担金に関して判定せよ。",
  lesson: [
    "加入しようとする者は加入の日までに、社員が事務所を増設したときは2週間以内に分担金を納付する。期限内に納付しないと社員の地位を失う(64条の9)。",
  ],
  choices: [
    {
      segments: [
        "保証協会に加入しようとする業者は、その加入しようとする日までに、弁済業務保証金分担金を納付しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "加入の日までに納付するから", correct: true },
        { text: "加入から2週間以内に納付するから", correct: false },
        { text: "加入後1か月以内に納付するから", correct: false },
      ],
      explanation:
        "加入するなら、加入の日までに納付します。根拠: 64条の9第1項1号",
    },
    {
      segments: [
        "社員が新たに事務所を設置したときは、その日から2週間以内に、分担金を納付しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "増設時の納付期限は2週間だから", correct: true },
        { text: "設置の日までに納付するから", correct: false },
        { text: "設置から1か月以内に納付するから", correct: false },
      ],
      explanation:
        "事務所を増やしたら、2週間以内に納付します。根拠: 64条の9第2項",
    },
    {
      segments: [
        "社員が、事務所の増設に伴う分担金を期限内に納付しないときは、その地位を失う。",
      ],
      correct: true,
      reasons: [
        { text: "期限内に納付しないと地位を失うから", correct: true },
        { text: "業務停止処分だけで地位は残るから", correct: false },
        { text: "催告を3回受けるまで地位は残るから", correct: false },
      ],
      explanation:
        "期限までに納付しないと、社員でなくなります。根拠: 64条の9第3項",
    },
    {
      segments: [
        "弁済業務保証金分担金は、",
        "国債などの有価証券をもって保証協会に納付することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "分担金は金銭で納付するから", correct: true },
        { text: "地方債なら分担金に使えるから", correct: false },
        { text: "半分まで有価証券が使えるから", correct: false },
      ],
      explanation:
        "分担金は、政令で定める額の金銭で納付します。根拠: 64条の9第1項",
    },
  ],
};
