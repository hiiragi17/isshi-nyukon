import type { Question } from "@/types";

/** q866 固定資産税(地方税法416条・432条)。Issue #1516 */
export const koteiShisanzei8: Question = {
  id: "q866",
  topicId: "q28",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q866 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000226_20260401_508AC0000000002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "固定資産税",
  law: "地方税法416条・432条",
  scenario:
    "固定資産税の価格の縦覧と不服の申出に関して判定せよ。",
  lesson: [
    "納税者が他の土地や家屋と比較できるよう、毎年4月1日から縦覧帳簿を縦覧させる。価格に不服があれば、固定資産評価審査委員会に審査の申出をする(416条・432条)。",
  ],
  choices: [
    {
      segments: [
        "市町村長は、固定資産税の納税者が他の土地又は家屋の価格と比較できるよう、縦覧帳簿を納税者の縦覧に供しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "比較のための縦覧は義務だから", correct: true },
        { text: "縦覧は申請した者にだけ認めるから", correct: false },
        { text: "縦覧は評価替えの年だけだから", correct: false },
      ],
      explanation:
        "他の価格と比べられるように、帳簿を縦覧させます。根拠: 416条1項",
    },
    {
      segments: [
        "縦覧期間は、原則として、毎年4月1日から、4月20日又は当該年度の最初の納期限の日のいずれか遅い日以後の日までの間である。",
      ],
      correct: true,
      reasons: [
        { text: "縦覧は4月1日から遅い方の日以後までだから", correct: true },
        { text: "縦覧は1月中の20日間だから", correct: false },
        { text: "縦覧は4月中の10日間に限るから", correct: false },
      ],
      explanation:
        "原則は、4月1日から、4月20日か最初の納期限の遅い方の日以後までです。根拠: 416条1項",
    },
    {
      segments: [
        "固定資産課税台帳に登録された価格に不服がある納税者は、固定資産評価審査委員会に、文書をもって審査の申出をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "価格の不服は評価審査委員会に申し出るから", correct: true },
        { text: "不服は市町村長に口頭で申し出るから", correct: false },
        { text: "不服は国土交通大臣に申し出るから", correct: false },
      ],
      explanation:
        "価格の不服は、固定資産評価審査委員会に文書で申し出ます。ただし、基準年度の価格を据え置く土地や家屋は、地目の変換や改築などの事情を主張する場合を除き、価格の申出ができません。根拠: 432条1項",
    },
    {
      segments: [
        "審査の申出は、納税通知書の交付を受けた日後",
        "6か月を経過する日までにすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期限は納税通知書の交付後3か月だから", correct: true },
        { text: "期限は交付後1か月だから", correct: false },
        { text: "申出の期限は定められていないから", correct: false },
      ],
      explanation:
        "納税通知書の交付を受けた日後3か月を経過する日までです。根拠: 432条1項",
    },
  ],
};
