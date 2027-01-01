import type { Question } from "@/types";

/** q742 不動産登記法(不動産登記法47条・64条・68条・74条・76条の2)。Issue #1408 */
export const fudousanTouki6: Question = {
  id: "q742",
  topicId: "q46",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q742 参照",
  },
  lawVersion: {
    revisionId: "416AC0000000123_20260401_506AC0000000030",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "不動産登記法",
  law: "不動産登記法47条・64条・68条・74条・76条の2",
  scenario:
    "不動産登記に関して判定せよ。",
  lesson: [
    "表題登記は取得から1か月以内(36条・47条)。相続による移転登記は、知った日から3年以内(76条の2)。",
  ],
  choices: [
    {
      segments: [
        "新築した建物の所有権を取得した者は、その所有権の取得の日から1か月以内に、表題登記を申請しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "建物の表題登記は1か月以内だから", correct: true },
        { text: "3年以内だから", correct: false },
        { text: "申請は任意だから", correct: false },
      ],
      explanation:
        "新築建物は、取得から1か月以内に表題登記を申請します。根拠: 47条1項",
    },
    {
      segments: [
        "相続で所有権を取得した者は、",
        "相続の開始を知った日から1年以内に、所有権の移転の登記を申請しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "3年以内に申請するから", correct: true },
        { text: "1か月以内に申請するから", correct: false },
        { text: "期限の定めはないから", correct: false },
      ],
      explanation:
        "自己のための相続開始と取得を知った日から3年以内です。根拠: 76条の2第1項",
    },
    {
      segments: [
        "登記名義人の住所の変更の登記は、",
        "登記権利者と登記義務者が共同して申請しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "登記名義人が単独で申請できるから", correct: true },
        { text: "市町村長の嘱託でしかできないから", correct: false },
        { text: "共同でしか申請できないから", correct: false },
      ],
      explanation:
        "氏名や住所の変更は、登記名義人が単独で申請できます。根拠: 64条1項",
    },
    {
      segments: [
        "権利に関する登記の抹消は、登記上の利害関係を有する第三者がいる場合でも、",
        "その承諾なしに申請できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "利害関係のある第三者の承諾が必要だから", correct: true },
        { text: "裁判所の許可があればよいから", correct: false },
        { text: "当事者の合意で足りるから", correct: false },
      ],
      explanation:
        "利害関係のある第三者がいるときは、承諾が必要です。根拠: 68条",
    },
  ],
};
