import type { Question } from "@/types";

/** q812 クーリングオフ(宅建業法37条の2・施行規則16条の5)。Issue #1408 */
export const coolingOffHyoushiki6: Question = {
  id: "q812",
  topicId: "q78",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q812 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "クーリングオフ",
  law: "宅建業法37条の2・施行規則16条の5",
  scenario:
    "宅地建物取引業者が自ら売主となる売買のクーリング・オフと申込みの場所に関して判定せよ。ただし、買主は宅地建物取引業者ではないものとする。",
  lesson: [
    "事務所や、専任の宅建士を置くべき案内所(土地に定着する建物内のもの)などで申込みをした場合は、クーリング・オフができない(37条の2第1項・規則16条の5)。",
  ],
  choices: [
    {
      segments: [
        "売主業者の事務所以外の場所で、継続的に業務を行うことができる施設があり、専任の宅地建物取引士を置くべき場所で買受けの申込みをした者は、クーリング・オフをすることができない。",
      ],
      correct: true,
      reasons: [
        { text: "その場所は事務所等に当たるから", correct: true },
        { text: "事務所以外ならすべて解除できるから", correct: false },
        { text: "書面で告げられなければ解除できるから", correct: false },
      ],
      explanation:
        "継続して業務ができる施設で宅建士を置くべき場所は、事務所等に含まれます。根拠: 規則16条の5第1号イ",
    },
    {
      segments: [
        "売主業者が売却の媒介を依頼した他の宅地建物取引業者の事務所で買受けの申込みをした者は、",
        "売主の事務所ではないから、クーリング・オフをすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "依頼を受けた業者の事務所も事務所等に当たるから", correct: true },
        { text: "媒介業者の事務所は場所の定めがないから", correct: false },
        { text: "申込みと契約が別の日なら解除できるから", correct: false },
      ],
      explanation:
        "売主から代理や媒介を頼まれた業者の事務所も、事務所等に当たります。根拠: 規則16条の5第1号ハ",
    },
    {
      segments: [
        "クーリング・オフによる申込みの撤回がされた場合、宅地建物取引業者は、受領した手付金から",
        "撤回に伴う事務の手数料を差し引いて返還することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受領した金銭は速やかに返還し、違約金等を請求できないから", correct: true },
        { text: "手数料は実費の範囲で差し引けるから", correct: false },
        { text: "特約があれば差し引けるから", correct: false },
      ],
      explanation:
        "撤回されたら、受け取った手付金などは速やかに返します。根拠: 37条の2第1項・3項",
    },
    {
      segments: [
        "クーリング・オフについて、買主に不利な特約は、",
        "買主が書面で承諾していれば有効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "買主に不利な特約は無効だから", correct: true },
        { text: "公正証書にすれば有効だから", correct: false },
        { text: "代金を減額すれば有効だから", correct: false },
      ],
      explanation:
        "37条の2に反して買主に不利な特約は、無効です。根拠: 37条の2第4項",
    },
  ],
};
