import type { Question } from "@/types";

/** q788 景品表示法(不当景品類及び不当表示防止法7条)。Issue #1408 */
export const keihinSochi4: Question = {
  id: "q788",
  topicId: "q57",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q788 参照",
  },
  lawVersion: {
    revisionId: "337AC0000000134_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日が基準日と一致しない法令があるため checked とする。",
  },
  category: "税・その他",
  topic: "景品表示法",
  law: "不当景品類及び不当表示防止法7条",
  scenario:
    "景品表示法の措置命令に関して判定せよ。",
  lesson: [
    "措置命令は、違反行為がなくなった後でもできる。合併後の法人や事業を承継・譲り受けた者にも命じられる。命令は命令書の謄本を送達して行う(7条)。",
  ],
  choices: [
    {
      segments: [
        "内閣総理大臣は、違反行為が既になくなっている場合でも、違反行為をした事業者に対して措置命令をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "違反行為がなくなった後でも命令できるから", correct: true },
        { text: "違反が続いている場合に限られるから", correct: false },
        { text: "命令できるのは裁判所だけだから", correct: false },
      ],
      explanation:
        "違反がやんだ後でも、措置命令はできます。根拠: 7条1項",
    },
    {
      segments: [
        "違反行為をした法人が合併により消滅したときは、合併後存続する法人に対して、措置命令をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "合併後の法人にも命令できるから", correct: true },
        { text: "消滅した法人の違反は問えないから", correct: false },
        { text: "合併前の代表者にしか命令できないから", correct: false },
      ],
      explanation:
        "合併後の法人にも命令できます。根拠: 7条1項2号",
    },
    {
      segments: [
        "違反行為に係る事業の全部を譲り受けた事業者に対しても、措置命令をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "事業の譲受人にも命令できるから", correct: true },
        { text: "譲受人は違反をしていないので命令できないから", correct: false },
        { text: "譲受けから1年以内に限られるから", correct: false },
      ],
      explanation:
        "事業を譲り受けた者にも命令できます。根拠: 7条1項4号",
    },
    {
      segments: [
        "事業者が、期間内に表示の裏付けとなる合理的な根拠を示す資料を提出しない場合でも、",
        "措置命令との関係で、優良誤認表示とみなされることはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "資料を出さなければ優良誤認とみなされるから", correct: true },
        { text: "立証は常に国がしなければならないから", correct: false },
        { text: "刑罰が科されるだけだから", correct: false },
      ],
      explanation:
        "資料を出さないと、措置命令との関係で優良誤認表示とみなされます。根拠: 7条2項",
    },
  ],
};
