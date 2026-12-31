import type { Question } from "@/types";

/** q689 景品表示法(不当景品類及び不当表示防止法7条・9条)。Issue #1302 */
export const keihinSochi2: Question = {
  id: "q689",
  topicId: "q57",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q689 参照",
  },
  lawVersion: {
    revisionId: "337AC0000000134_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-01)が基準日と一致しないため checked とする。",
  },
  category: "税・その他",
  topic: "景品表示法",
  law: "不当景品類及び不当表示防止法7条・9条",
  scenario:
    "景品表示法の措置命令と課徴金に関して判定せよ。",
  lesson: [
    "措置命令は命令書の謄本を送達して行う。違反した法人が合併で消えても、後の法人などに命令できる(7条)。",
    "根拠資料を提出しなければ、表示は優良誤認とみなす(7条2項)。自ら違反を報告すれば課徴金は50%減額(調査を予知した報告は除く。9条)。",
  ],
  choices: [
    {
      segments: [
        "課徴金の対象となる違反を、調査による納付命令を予知せずに内閣総理大臣へ自ら報告した事業者の課徴金は、50%減額される。",
      ],
      correct: true,
      reasons: [
        { text: "自主的な報告は50%減額だから", correct: true },
        { text: "100%免除されるから", correct: false },
        { text: "減額の制度はないから", correct: false },
      ],
      explanation:
        "調査を予知せずに自分で報告すれば、課徴金は半額になります。根拠: 9条",
    },
    {
      segments: [
        "措置命令は、",
        "口頭で告げれば効力が生じる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "措置命令書の謄本を送達して行うから", correct: true },
        { text: "新聞の公告で行うから", correct: false },
        { text: "口頭でも書面でも任意だから", correct: false },
      ],
      explanation:
        "措置命令は、命令書の謄本を送って行います。根拠: 7条3項",
    },
    {
      segments: [
        "違反行為をした法人が合併により消滅した場合、内閣総理大臣は、",
        "合併後に存続する法人に対して措置命令をすることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "合併後の法人にも措置命令ができるから", correct: true },
        { text: "消滅した法人の役員にだけできるから", correct: false },
        { text: "合併があれば違反は消えるから", correct: false },
      ],
      explanation:
        "合併で法人が消えても、後の法人に命令できます。根拠: 7条1項2号",
    },
    {
      segments: [
        "内閣総理大臣が表示の裏付けとなる合理的な根拠の資料の提出を求めた場合に、事業者が提出しないときは、",
        "その表示は優良誤認表示に該当しないと推定される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "提出しなければ該当する表示とみなされるから", correct: true },
        { text: "提出がなければ調査が打ち切られるから", correct: false },
        { text: "追加で資料を求めるまで判断できないから", correct: false },
      ],
      explanation:
        "資料を出さないと、優良誤認の表示とみなされます。根拠: 7条2項",
    },
  ],
};
