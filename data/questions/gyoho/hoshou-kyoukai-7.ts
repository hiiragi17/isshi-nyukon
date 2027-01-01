import type { Question } from "@/types";

/** q775 保証協会(弁済業務保証金)(宅建業法64条の3・64条の5)。Issue #1408 */
export const hoshouKyoukai7: Question = {
  id: "q775",
  topicId: "q32",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q775 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "保証協会(弁済業務保証金)",
  law: "宅建業法64条の3・64条の5",
  scenario:
    "宅地建物取引業保証協会の苦情の解決の業務に関して判定せよ。",
  lesson: [
    "苦情の解決の申出があれば、相談に応じ、助言し、事情を調査し、社員に通知して迅速な処理を求める。社員は説明や資料の求めを、正当な理由がなければ拒めない。結果は社員に周知させる(64条の5)。",
  ],
  choices: [
    {
      segments: [
        "保証協会は、社員の取り扱った取引について苦情の解決の申出があったときは、社員に苦情の内容を通知して、迅速な処理を求めなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "社員への通知と処理の求めは協会の義務だから", correct: true },
        { text: "通知するかは協会の任意だから", correct: false },
        { text: "免許権者が社員に通知するから", correct: false },
      ],
      explanation:
        "相談や調査とあわせて、社員に通知して迅速な処理を求めます。根拠: 64条の5第1項",
    },
    {
      segments: [
        "社員は、保証協会から苦情の解決のために資料の提出を求められたときは、正当な理由がある場合でなければ、これを拒んではならない。",
      ],
      correct: true,
      reasons: [
        { text: "正当な理由がなければ拒めないから", correct: true },
        { text: "資料の提出はいつでも任意だから", correct: false },
        { text: "裁判所の命令がある場合だけ応じればよいから", correct: false },
      ],
      explanation:
        "正当な理由がなければ、拒めません。根拠: 64条の5第3項",
    },
    {
      segments: [
        "苦情の解決は、保証協会が適正かつ確実に実施しなければならない業務である。",
      ],
      correct: true,
      reasons: [
        { text: "苦情の解決は必須業務だから", correct: true },
        { text: "苦情の解決は任意の業務だから", correct: false },
        { text: "苦情の解決は免許権者の業務だから", correct: false },
      ],
      explanation:
        "苦情の解決・研修・弁済業務は、必須の業務です。根拠: 64条の3第1項",
    },
    {
      segments: [
        "保証協会は、苦情の解決の申出とその解決の結果について、",
        "申出のあった社員だけに知らせれば足り、他の社員に周知させる必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "社員に周知させなければならないから", correct: true },
        { text: "結果は公表が禁止されているから", correct: false },
        { text: "周知は免許権者が行うから", correct: false },
      ],
      explanation:
        "申出と解決の結果は、社員に周知させます。根拠: 64条の5第4項",
    },
  ],
};
