import type { Question } from "@/types";

/** q231 不動産取得税の手続(徴収・税の区分・合併・中古住宅の控除)(○1つ) */
export const fudousanShutokuzei2: Question = {
  id: "q231",
  topicId: "q27",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #833)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/zei-verification.md の q231",
  },
  lawVersion: {
    revisionId: "325AC0000000226_20260401_508AC0000000002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "税・その他",
  topic: "不動産取得税",
  law: "地方税法4条2項・73条の7・73条の14第3項・73条の17",
  scenario:
    "不動産取得税に関する次の記述を判定せよ。",
  lesson: [
    "不動産取得税は道府県の普通税。目的税ではない(4条2項)。",
    "徴収は普通徴収。納税通知書で納める(73条の17)。",
    "相続や法人の合併による取得には課税されない(73条の7)。",
    "自分が住むための耐震基準適合既存住宅は、新築当時の控除額を価格から引く(73条の14第3項)。",
  ],
  choices: [
    {
      segments: [
        "不動産取得税の徴収は、",
        "普通徴収の方法によらなければ",
        "ならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "不動産取得税の徴収は、普通徴収の方法によらなければならないと定められているから",
          correct: true,
        },
        {
          text: "不動産取得税は、取得者が自分で税額を計算する申告納付の方法で徴収すると定められているから",
          correct: false,
        },
        {
          text: "不動産取得税は、売主が代わりに集める特別徴収の方法で徴収すると定められているから",
          correct: false,
        },
      ],
      explanation:
        "その通り。納税通知書を受け取って納める普通徴収です(地方税法73条の17第1項)。",
    },
    {
      segments: [
        "不動産取得税は、道府県が課する税のうち、",
        "使いみちを特定しない普通税ではなく、使いみちが決まっている目的税に区分される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "不動産取得税は、道府県が普通税として課するものに挙げられているから",
          correct: true,
        },
        {
          text: "不動産取得税は、道府県が目的税として課するものに挙げられているから",
          correct: false,
        },
        {
          text: "不動産取得税は、市町村が課する税と定められているから",
          correct: false,
        },
      ],
      explanation:
        "誤り。不動産取得税は目的税ではなく、普通税です(地方税法4条2項4号)。",
    },
    {
      segments: [
        "法人の合併により不動産を取得した場合には、",
        "不動産取得税が",
        "課される。",
      ],
      correct: false,
      wrongIndex: 2,
      reasons: [
        {
          text: "法人の合併による不動産の取得には、不動産取得税を課することができないと定められているから",
          correct: true,
        },
        {
          text: "法人の合併による取得も、売買と同じように課税すると定められているから",
          correct: false,
        },
        {
          text: "法人の合併による取得は、税率を半分にして課税すると定められているから",
          correct: false,
        },
      ],
      explanation:
        "誤り。合併による取得は非課税です。相続と同じく、形式的な移転として扱います(地方税法73条の7第2号)。",
    },
    {
      segments: [
        "個人が自分の住むための耐震基準適合既存住宅を取得した場合、価格から控除する額は、",
        "その住宅が新築された時ではなく、取得した時の新築住宅の控除額である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "控除するのは、その住宅が新築された時に施行されていた規定による控除額だから",
          correct: true,
        },
        {
          text: "控除するのは、取得した時点の新築住宅の控除額だから",
          correct: false,
        },
        {
          text: "既存住宅の取得には、価格から控除する特例がないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。引くのは、その住宅が新築された時の控除額です。取得した時の額ではありません(地方税法73条の14第3項)。",
    },
  ],
};
