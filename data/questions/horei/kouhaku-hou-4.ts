import type { Question } from "@/types";

/** q676 公有地拡大推進法(公有地の拡大の推進に関する法律5条・6条・8条・9条)。Issue #1302 */
export const kouhakuHou4: Question = {
  id: "q676",
  topicId: "q286",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q676 参照",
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
  law: "公有地の拡大の推進に関する法律5条・6条・8条・9条",
  scenario:
    "公有地の拡大の推進に関する法律に関して判定せよ。",
  lesson: [
    "申出と通知。買取り希望の申出は、市の区域内は市長に、町村は町村長経由で知事にする(5条1項)。協議を行う団体は買取りの目的を示して通知される(6条1項)。",
    "譲渡制限と用途。協議が成立しないことが明らかになれば、その時から譲り渡せる(8条1号)。買い取った土地は都市施設などの事業に使う(9条1項)。",
  ],
  choices: [
    {
      segments: [
        "市の区域内に所在する土地について、地方公共団体等による買取りを希望する旨の申出をする場合は、その市の長に対して行う。",
      ],
      correct: true,
      reasons: [
        { text: "市の区域内の土地は市長に申し出るから", correct: true },
        { text: "町村長を経由して知事に申し出るから", correct: false },
        { text: "国土交通大臣に申し出るから", correct: false },
      ],
      explanation:
        "市内の土地の買取り希望は、市長に申し出ます。根拠: 5条1項",
    },
    {
      segments: [
        "都道府県知事又は市長が定めた地方公共団体等が買取りの協議を行う場合、知事又は市長は、届出者に対し、買取りの目的を示してその旨を通知する。",
      ],
      correct: true,
      reasons: [
        { text: "通知には買取りの目的を示すから", correct: true },
        { text: "目的は示さなくてよいから", correct: false },
        { text: "通知は地方公共団体等が直接するから", correct: false },
      ],
      explanation:
        "協議の通知では、買取りの目的も示します。根拠: 6条1項",
    },
    {
      segments: [
        "届出の手続により買い取られた土地は、都市施設に関する事業など法律で定める事業又はその代替地の用に供されなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "買い取った土地の用途は法律で限定されるから", correct: true },
        { text: "自由に転売できるから", correct: false },
        { text: "住宅の分譲にだけ使うから", correct: false },
      ],
      explanation:
        "買い取った土地は、定められた事業の用に使います。根拠: 9条1項",
    },
    {
      segments: [
        "買取りの協議を行う旨の通知があった後、協議が成立しないことが明らかになった場合でも、",
        "通知の日から3週間を経過するまでは、第三者に譲り渡すことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不成立が明らかになった時まで制限されるから", correct: true },
        { text: "制限は6週間続くから", correct: false },
        { text: "通知後は制限が一切ないから", correct: false },
      ],
      explanation:
        "不成立が明らかになれば、その時点で譲渡制限が解けます。根拠: 8条1号",
    },
  ],
};
