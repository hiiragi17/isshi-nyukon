import type { Question } from "@/types";

/** q592 クーリングオフ(書面の発信・返還・特約)(宅建業法37条の2)。Issue #1196 */
export const coolingOff4: Question = {
  id: "q592",
  topicId: "q4",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q592 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "クーリングオフ(書面の発信・返還・特約)",
  law: "宅建業法37条の2",
  scenario:
    "宅建業者Aが自ら売主となり、宅建業者でないBが事務所等以外の場所で締結した宅地の売買契約のクーリングオフに関して、次の記述を判定せよ。",
  lesson: [
    "効力の発生。撤回や解除は、書面を発した時に効力を生じる(37条の2第2項)。",
    "返還と特約。撤回等があれば、業者は受領した手付金などを速やかに返す(3項)。申込者等に不利な特約は無効(4項)。",
  ],
  choices: [
    {
      segments: [
        "Bが解除したときは、Aは、売買契約の締結に際して受領した手付金を、速やかにBに返還しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "受領した金銭は速やかに返すから", correct: true },
        { text: "手付は没収できるから", correct: false },
        { text: "違約金と相殺できるから", correct: false },
      ],
      explanation:
        "その通り(37条の2第3項)。",
    },
    {
      segments: [
        "Bがクーリングオフにより解除した場合、Aは、解除に伴う損害賠償又は違約金の支払を請求することができない。",
      ],
      correct: true,
      reasons: [
        { text: "解除に伴う損害賠償や違約金は請求できないから", correct: true },
        { text: "実費は請求できるから", correct: false },
        { text: "違約金は特約があれば請求できるから", correct: false },
      ],
      explanation:
        "その通り(37条の2第1項)。",
    },
    {
      segments: [
        "「解除は書面がAに到達した時に効力を生じる」とする特約は、Bに不利なものであり、無効である。",
      ],
      correct: true,
      reasons: [
        { text: "発信時に効力が生じる定めより不利な特約だから", correct: true },
        { text: "特約は自由だから", correct: false },
        { text: "到達時が原則だから", correct: false },
      ],
      explanation:
        "その通り(37条の2第2項・4項)。",
    },
    {
      segments: [
        "Bが宅地の引渡しを受けた場合は、",
        "代金の全部を支払っていなくても、解除することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "引渡しと全部の支払の両方が必要だから", correct: true },
        { text: "引渡しがあれば足りるから", correct: false },
        { text: "代金の半分で足りるから", correct: false },
      ],
      explanation:
        "誤り。引渡しを受け、かつ代金の全部を支払ったときに解除できなくなります(37条の2第1項2号)。",
    },
  ],
};
