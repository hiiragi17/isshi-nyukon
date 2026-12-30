import type { Question } from "@/types";

/** q413 免許の届出・免許換え(宅建業法3条・7条・9条)。Issue #848 */
export const menkyoTodokede3: Question = {
  id: "q413",
  topicId: "q72",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「確認してtrueにして」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q413 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許の届出・免許換え",
  law: "宅建業法3条・7条・9条",
  scenario:
    "甲県知事の免許を受けて宅建業を営む法人Bに関する次の記述を判定せよ。",
  lesson: [
    "免許換え。事務所の設置状況が変わって新たな免許を受けたときは、従前の免許は効力を失う(7条)。二以上の都道府県に事務所を置くなら大臣免許(3条1項)。",
    "有効期間と変更の届出。免許の有効期間は5年(3条2項)。役員の氏名などの変更は30日以内に届け出る(9条)。",
  ],
  choices: [
    {
      segments: [
        "Bが甲県内の事務所を廃止し、乙県内にのみ事務所を設置することとなって、乙県知事の免許を受けたときは、甲県知事の免許は、その効力を失う。",
      ],
      correct: true,
      reasons: [
        { text: "免許換えで新免許を受けると、従前の免許は失効するから", correct: true },
        { text: "甲県知事の免許は、有効期間の満了まで残るから", correct: false },
        { text: "乙県知事の免許は受けられず、大臣免許が必要だから", correct: false },
      ],
      explanation:
        "その通り(7条1項2号)。",
    },
    {
      segments: [
        "Bの役員の氏名に変更があった場合、Bは、",
        "2週間以内に、甲県知事に届け出なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "変更の届出は30日以内だから", correct: true },
        { text: "役員の変更は、届出が不要だから", correct: false },
        { text: "届出の期限は60日以内だから", correct: false },
      ],
      explanation:
        "誤り。30日以内に届け出ます(9条)。",
    },
    {
      segments: [
        "Bが受けた宅建業の免許の有効期間は、",
        "3年である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "免許の有効期間は5年だから", correct: true },
        { text: "有効期間の定めはないから", correct: false },
        { text: "知事免許の有効期間は10年だから", correct: false },
      ],
      explanation:
        "誤り。有効期間は5年です(3条2項)。",
    },
    {
      segments: [
        "Bが甲県に加えて乙県にも事務所を設置して宅建業を営もうとする場合、",
        "甲県知事の免許のままでよく、他の免許を受ける必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "二以上の都道府県に事務所を置くには、国土交通大臣の免許が必要だから", correct: true },
        { text: "乙県知事の免許を追加で受ければよいから", correct: false },
        { text: "事務所の追加は、届出だけで足りるから", correct: false },
      ],
      explanation:
        "誤り。国土交通大臣の免許が必要です(3条1項)。",
    },
  ],
};
