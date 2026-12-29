import type { Question } from "@/types";

/** q386 短期居住権の成立と消滅(民法1037条・1038条)。Issue #848 */
export const haiguushaTankiKyojuu2: Question = {
  id: "q386",
  topicId: "q334",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてレビュー通ったらマージして次へ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q386 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "短期居住権の成立と消滅",
  law: "民法1037条・1038条",
  scenario:
    "Aが死亡した。Aの配偶者Bは、相続開始の時にAの所有する甲建物に無償で住んでいた。Bは相続開始の時に配偶者居住権を取得しておらず、相続欠格や廃除もない。",
  lesson: [
    "成立。配偶者が、相続財産である建物に相続開始の時に無償で住んでいた場合に認められる。相続開始の時に配偶者居住権を取得したときなどは別(1037条1項)。建物を取得した人は、譲渡などで配偶者の使用を妨げてはならない(2項)。",
    "消滅。遺産分割で建物の帰属を決める場合でないときは、取得者はいつでも消滅を申し入れることができ、申入れの日から6か月を経過する日まで使える(1037条1項2号・3項)。配偶者が使い方の決まりに反したり、承諾なしに第三者に使わせたりすると、取得者は意思表示で消滅させることができる(1038条)。",
  ],
  choices: [
    {
      segments: [
        "甲建物を取得した者は、第三者への譲渡その他の方法により、Bの甲建物の使用を妨げてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "取得者は、譲渡などで使用を妨げてはならないから", correct: true },
        { text: "取得者は、自由に譲渡して使用をやめさせられるから", correct: false },
        { text: "使用を妨げてはならないのは、第三者だけだから", correct: false },
      ],
      explanation:
        "その通り。取得者に課される義務です(民法1037条2項)。",
    },
    {
      segments: [
        "Bを含む共同相続人の間で遺産の分割をすべき場合でないときは、Bは、配偶者短期居住権の消滅の申入れの日から6か月を経過する日までの間、甲建物を無償で使用することができる。",
      ],
      correct: true,
      reasons: [
        { text: "分割の場合でなければ、申入れから6か月まで使えるから", correct: true },
        { text: "申入れがあれば、その日に退去しなければならないから", correct: false },
        { text: "分割の場合でなければ、1年間は使えるから", correct: false },
      ],
      explanation:
        "その通り。期限は申入れの日から6か月です(民法1037条1項2号)。",
    },
    {
      segments: [
        "Bが、甲建物を取得した者の承諾を得ないで第三者に甲建物を使用させたときは、甲建物を取得した者は、Bに対する意思表示によって配偶者短期居住権を消滅させることができる。",
      ],
      correct: true,
      reasons: [
        { text: "無断で第三者に使わせると、意思表示で消滅させられるから", correct: true },
        { text: "消滅させるには、必ず裁判が必要だから", correct: false },
        { text: "第三者に使わせるのは、配偶者の自由だから", correct: false },
      ],
      explanation:
        "その通り。違反があれば意思表示で消滅させられます(民法1038条3項)。",
    },
    {
      segments: [
        "仮にBが相続開始の時に甲建物に賃料を支払って住んでいた場合でも、",
        "Bは、配偶者短期居住権を取得する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "短期居住権は、無償で住んでいた場合の権利だから", correct: true },
        { text: "賃料を払っていた場合は、期間が2倍になるから", correct: false },
        { text: "短期居住権は、建物を所有する配偶者の権利だから", correct: false },
      ],
      explanation:
        "誤り。無償で住んでいたことが要件です(民法1037条1項)。",
    },
  ],
};
