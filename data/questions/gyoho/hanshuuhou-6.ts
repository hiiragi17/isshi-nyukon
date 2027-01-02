import type { Question } from "@/types";

/** q814 犯罪収益移転防止法(取引時確認等)(犯罪収益移転防止法4条・6条・7条・8条)。Issue #1408 */
export const hanshuuhou6: Question = {
  id: "q814",
  topicId: "q94",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q814 参照",
  },
  lawVersion: {
    revisionId: "419AC0000000022_20260101_507AC1000000065",
    verifiedAgainst: "2026-01-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日が基準日と一致しない法令があるため checked とする。",
  },
  category: "宅建業法",
  topic: "犯罪収益移転防止法(取引時確認等)",
  law: "犯罪収益移転防止法4条・6条・7条・8条",
  scenario:
    "宅地建物取引業者の犯罪収益移転防止法上の義務に関して判定せよ。",
  lesson: [
    "特定取引では取引時確認をし、確認記録と取引記録を作成して7年間保存する。疑わしい取引は速やかに行政庁へ届け出て、その事実を顧客に漏らしてはならない(4条・6条・7条・8条)。",
  ],
  choices: [
    {
      segments: [
        "取引時確認では、顧客が自然人である場合、本人特定事項のほか、取引を行う目的と職業を確認しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "目的と職業は確認事項だから", correct: true },
        { text: "本人特定事項だけで足りるから", correct: false },
        { text: "職業の確認は法人に限るから", correct: false },
      ],
      explanation:
        "個人の顧客は、氏名・住居・生年月日、目的、職業を確認します。根拠: 4条1項",
    },
    {
      segments: [
        "取引記録は、その取引が行われた日から7年間保存しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "取引記録の保存期間は7年だから", correct: true },
        { text: "5年間の保存で足りるから", correct: false },
        { text: "10年間の保存が必要だから", correct: false },
      ],
      explanation:
        "取引記録は、取引の日から7年間保存します。根拠: 7条3項",
    },
    {
      segments: [
        "特定事業者は、疑わしい取引の届出を行おうとすることを、その顧客に漏らしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "届出の予定も漏らしてはならないから", correct: true },
        { text: "漏らしてはならないのは届出後だけだから", correct: false },
        { text: "顧客の同意があれば伝えてよいから", correct: false },
      ],
      explanation:
        "届出をしようとすることも、した後も、顧客に知らせてはいけません。根拠: 8条4項",
    },
    {
      segments: [
        "会社の代表者がその会社のために取引をする場合、",
        "会社の本人特定事項を確認すれば、代表者の確認は必要ない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "会社に加えて代表者の本人特定事項も確認するから", correct: true },
        { text: "代表者の確認は任意だから", correct: false },
        { text: "登記事項証明書があれば不要だから", correct: false },
      ],
      explanation:
        "実際に取引を担当する人の本人特定事項も確認します。根拠: 4条4項",
    },
  ],
};
