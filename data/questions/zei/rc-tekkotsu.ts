import type { Question } from "@/types";

/** q304 鉄筋コンクリート造の柱・かぶり厚さと鉄骨造の柱脚(○1つ) */
export const rcTekkotsu: Question = {
  id: "q304",
  topicId: "q56",
  addedAt: "2026-12-27",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #919)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「いっしそのように続けて」(別セッションのカードで許可された「#920 を確認して true にし、レビューが通ったらマージ」)で verified: true にした。人は原文を確認していない。記録は docs/verification/zei-verification.md の q304",
  },
  lawVersion: {
    revisionId: "325CO0000000338_20251201_507CO0000000377",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-12-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "税・その他",
  topic: "建物",
  law: "建築基準法施行令66条・76条・77条・79条",
  scenario: "鉄筋コンクリート造と鉄骨造の構造について、建築基準法施行令の原則に基づき、次の記述を判定せよ。",
  lesson: [
    "鉄筋コンクリート造の主要な柱の主筋は4本以上で、帯筋と緊結する。",
    "かぶり厚さは、原則として、耐力壁以外の壁・床は2cm以上、耐力壁・柱・はりは3cm以上。",
    "型枠と支柱は、コンクリートが自重と施工中の荷重に耐える強度になるまで外さない。",
    "鉄骨造の主要な柱の脚部は、滑節構造の場合を除き、基礎に緊結する。",
  ],
  choices: [
    {
      segments: [
        "鉄筋コンクリート造の建築物の構造耐力上主要な部分である柱の主筋は、原則として、",
        "4本以上としなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "主要な柱の主筋は、4本以上と定められているから",
          correct: true,
        },
        {
          text: "主筋は、2本あれば足りると定められているから",
          correct: false,
        },
        {
          text: "主筋の本数には、定めがないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(77条1号)。",
    },
    {
      segments: [
        "鉄筋に対するコンクリートのかぶり厚さは、原則として、柱やはりにあっては",
        "2センチメートル以上あれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "柱やはりのかぶり厚さは、原則3cm以上だから",
          correct: true,
        },
        {
          text: "柱やはりも、壁や床と同じ2cm以上だから",
          correct: false,
        },
        {
          text: "かぶり厚さには、定めがないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。耐力壁・柱・はりは3cm以上です(79条1項)。",
    },
    {
      segments: [
        "構造耐力上主要な部分に係る型わく及び支柱は、コンクリートを打ち込んだ後であれば、",
        "強度が出ていなくても取り外すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "自重や施工中の荷重で損傷しない強度になるまで、外せないから",
          correct: true,
        },
        {
          text: "打ち込みが終われば、すぐに外してよいから",
          correct: false,
        },
        {
          text: "型わくと支柱は、完成後も外せないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。必要な強度になるまで外せません(76条1項)。",
    },
    {
      segments: [
        "鉄骨造の建築物の構造耐力上主要な部分である柱の脚部は、滑節構造でない場合であっても、",
        "基礎に緊結する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "滑節構造でなければ、基礎に緊結しなければならないから",
          correct: true,
        },
        {
          text: "鉄骨の柱は、自重があるので緊結は不要だから",
          correct: false,
        },
        {
          text: "緊結が必要なのは、木造の柱だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。基礎に緊結します(66条)。",
    },
  ],
};
