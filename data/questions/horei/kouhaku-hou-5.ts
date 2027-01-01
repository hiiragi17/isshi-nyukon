import type { Question } from "@/types";

/** q712 公有地拡大推進法(公有地の拡大の推進に関する法律4条・6条・8条・9条)。Issue #1302 */
export const kouhakuHou5: Question = {
  id: "q712",
  topicId: "q286",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q712 参照",
  },
  lawVersion: {
    revisionId: "347AC0000000066_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "法令上の制限",
  topic: "公有地拡大推進法",
  law: "公有地の拡大の推進に関する法律4条・6条・8条・9条",
  scenario:
    "公有地の拡大の推進に関する法律に関して判定せよ。",
  lesson: [
    "届出・申出があると、買取りの協議の通知は3週間以内(6条2項)。通知を受けた人は、正当な理由なく協議を拒めない(6条4項)。",
    "届出は、市の区域なら市長へ、町村の区域なら町村長を経由して知事へ(4条1項)。",
  ],
  choices: [
    {
      segments: [
        "町村の区域内の土地の有償譲渡の届出は、町村の長を経由して都道府県知事に対して行う。",
      ],
      correct: true,
      reasons: [
        { text: "町村の区域では町村長を経由して知事に届け出るから", correct: true },
        { text: "町村の長に対して届け出れば足りるから", correct: false },
        { text: "国土交通大臣に届け出るから", correct: false },
      ],
      explanation:
        "町村の区域は、町村長を経由して知事に届け出ます。根拠: 4条1項",
    },
    {
      segments: [
        "買取りの協議を行う旨の通知を受けた者は、",
        "理由がなくても、協議を拒むことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "正当な理由がなければ拒めないから", correct: true },
        { text: "協議は任意だからいつでも拒めるから", correct: false },
        { text: "通知には何の効果もないから", correct: false },
      ],
      explanation:
        "正当な理由がなければ、協議を拒めません。根拠: 6条4項",
    },
    {
      segments: [
        "届出をした者は、買取りの協議の通知があった場合でも、",
        "通知の日の翌日から、その土地を第三者に譲り渡すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "通知から3週間は譲り渡せないから", correct: true },
        { text: "届出をすればすぐ譲り渡せるから", correct: false },
        { text: "通知があると1年間譲り渡せないから", correct: false },
      ],
      explanation:
        "通知から3週間は譲り渡せません。不成立が明らかになれば、その時までです。根拠: 8条1号",
    },
    {
      segments: [
        "買取りの協議で地方公共団体等が買い取った土地は、",
        "どのような用途に使うこともできる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "法律で定める事業などの用に使う必要があるから", correct: true },
        { text: "公共団体が自由に使える財産だから", correct: false },
        { text: "すぐ民間に売る決まりだから", correct: false },
      ],
      explanation:
        "買い取った土地は、都市施設の事業など法律で定める事業やその代替地に使います。根拠: 9条1項",
    },
  ],
};
