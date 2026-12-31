import type { Question } from "@/types";

/** q706 借地借家法(借地の対抗力・建物買取請求権・定期借地権)(借地借家法13条・16条・22条・23条)。Issue #1302 */
export const shakuchi5: Question = {
  id: "q706",
  topicId: "q70",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q706 参照",
  },
  lawVersion: {
    revisionId: "403AC0000000090_20230614_505AC0000000053",
    verifiedAgainst: "2023-06-14",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2023-06-14)が基準日と一致しないため checked とする。",
  },
  category: "権利関係(民法)",
  topic: "借地借家法(借地の対抗力・建物買取請求権・定期借地権)",
  law: "借地借家法13条・16条・22条・23条",
  scenario:
    "借地権の建物買取請求権と定期借地権に関して判定せよ。",
  lesson: [
    "期間満了で更新がないとき、借地権者は建物などを時価で買い取るよう請求できる(13条1項)。これに反し借地権者に不利な特約は無効(16条)。",
    "事業用で期間10年以上30年未満の借地権には、13条の建物買取請求などは適用されない(23条2項)。",
  ],
  choices: [
    {
      segments: [
        "存続期間の満了で契約が更新されないとき、「借地権者は建物の買取りを請求しない」という特約をしても、定期借地権などでなければ、その特約は無効である。",
      ],
      correct: true,
      reasons: [
        { text: "13条に反して借地権者に不利な特約は無効だから", correct: true },
        { text: "当事者の合意があれば有効だから", correct: false },
        { text: "建物買取請求権は放棄できるから", correct: false },
      ],
      explanation:
        "普通の借地では、買取請求を排除する特約は無効です。根拠: 13条・16条",
    },
    {
      segments: [
        "専ら事業の用に供する建物の所有を目的とする存続期間20年の借地権には、借地借家法13条の建物買取請求権の規定は適用されない。",
      ],
      correct: true,
      reasons: [
        { text: "10年以上30年未満の事業用借地権には適用されないから", correct: true },
        { text: "期間に関係なく適用されるから", correct: false },
        { text: "公正証書でなければ適用されないから", correct: false },
      ],
      explanation:
        "10年以上30年未満の事業用借地権には、適用されません。根拠: 23条2項",
    },
    {
      segments: [
        "専ら事業の用に供する建物の所有を目的とする借地権の設定を目的とする契約は、",
        "公正証書でなくても、書面であればすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "事業用定期借地権の契約は公正証書に限られるから", correct: true },
        { text: "電磁的記録でもよいから", correct: false },
        { text: "当事者の合意だけでよいから", correct: false },
      ],
      explanation:
        "事業用定期借地権の契約は、公正証書でします。根拠: 23条3項",
    },
    {
      segments: [
        "一般定期借地権の特約は、公正証書による等書面によってしなければならないが、その内容を記録した電磁的記録でされたときは、書面によってされたものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "書面か電磁的記録でする必要があるから", correct: true },
        { text: "必ず公正証書でなければならず電磁的記録では足りないから", correct: false },
        { text: "口頭の合意だけでよいから", correct: false },
      ],
      explanation:
        "特約は、書面か電磁的記録でします。根拠: 22条1項・2項",
    },
  ],
};
