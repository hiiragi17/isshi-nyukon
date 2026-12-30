import type { Question } from "@/types";

/** q456 使用貸借(民法593条の2・597条・598条・600条)。Issue #1096 */
export const shiyouTaishaku3: Question = {
  id: "q456",
  topicId: "q67",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「一肢入魂の次の5問 q455〜q459 を進めてください。原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージしてください。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q456 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "使用貸借",
  law: "民法593条の2・597条・598条・600条",
  scenario:
    "使用貸借について、次の記述を判定せよ。",
  lesson: [
    "終わり方。書面によらない使用貸借の貸主は、借主が受け取るまで解除できる(593条の2)。期間を定めず目的を定めたときは、目的に従った使用収益を終えると終了し(597条2項)、足りる期間が過ぎれば貸主は解除できる(598条1項)。",
    "返還後の請求。契約の本旨に反する使用収益による損害の賠償と、借主が支出した費用の償還は、貸主が返還を受けた時から1年以内に請求する(600条1項)。",
  ],
  choices: [
    {
      segments: [
        "書面によらない使用貸借の貸主は、借主が借用物を受け取るまで、契約の解除をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "書面によらなければ、受取りまで貸主は解除できるから", correct: true },
        { text: "使用貸借の貸主は、受取り前でも解除できないから", correct: false },
        { text: "解除には、借主の承諾が必要だから", correct: false },
      ],
      explanation:
        "その通り(593条の2)。",
    },
    {
      segments: [
        "当事者が使用貸借の期間を定めず、使用及び収益の目的を定めた場合、使用貸借は、借主がその目的に従い使用及び収益を終えることによって終了する。",
      ],
      correct: true,
      reasons: [
        { text: "期間がなく目的があれば、使用収益の終了で終わるから", correct: true },
        { text: "期間の定めがない使用貸借は、終了することがないから", correct: false },
        { text: "終了には、必ず貸主の解除の意思表示が必要だから", correct: false },
      ],
      explanation:
        "その通り(597条2項)。",
    },
    {
      segments: [
        "当事者が使用貸借の期間を定めず、使用及び収益の目的を定めた場合、その目的に従い借主が使用及び収益をするのに足りる期間を経過したときは、貸主は、契約の解除をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "足りる期間が過ぎれば、貸主は解除できるから", correct: true },
        { text: "目的を定めたら、貸主は一切解除できないから", correct: false },
        { text: "解除できるのは、借主が目的を達した後だけだから", correct: false },
      ],
      explanation:
        "その通り(598条1項)。",
    },
    {
      segments: [
        "使用貸借の契約の本旨に反する使用によって生じた損害の賠償は、貸主が",
        "返還を受けた時から3年以内に請求しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "請求の期限は、返還を受けた時から1年以内だから", correct: true },
        { text: "損害賠償の請求には、期間の制限がないから", correct: false },
        { text: "期限は、契約をした時から数えるから", correct: false },
      ],
      explanation:
        "誤り。1年以内です(600条1項)。",
    },
  ],
};
