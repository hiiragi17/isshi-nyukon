import type { Question } from "@/types";

/** q457 借地借家法(借地の期間・更新・譲渡の許可)(借地借家法3条・4条・5条・19条)。Issue #1096 */
export const shakuchi3: Question = {
  id: "q457",
  topicId: "q70",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「一肢入魂の次の5問 q455〜q459 を進めてください。原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージしてください。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q457 参照",
  },
  lawVersion: {
    revisionId: "403AC0000000090_20230614_505AC0000000053",
    verifiedAgainst: "2023-06-14",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2023-06-14)が基準日と一致しないため checked とする。",
  },
  category: "権利関係(民法)",
  topic: "借地借家法(借地の期間・更新・譲渡の許可)",
  law: "借地借家法3条・4条・5条・19条",
  scenario:
    "建物の所有を目的とする普通の借地権(定期借地権等ではないもの)について、次の記述を判定せよ。",
  lesson: [
    "期間。存続期間は30年で、契約でより長い期間を定めたときはその期間(3条)。更新後は、最初の更新が20年、その後は10年で、より長く定めればその期間(4条)。",
    "更新と譲渡。期間満了時の更新請求で従前と同じ条件の更新とみなすのは、建物がある場合に限る(5条1項)。建物の譲渡に伴う賃借権の譲渡を地主が承諾しないとき、不利となるおそれがなければ、裁判所は借地権者の申立てで代わりの許可を与えられる(19条1項)。",
  ],
  choices: [
    {
      segments: [
        "借地権の存続期間は30年であるが、契約でこれより長い期間を定めたときは、その期間となる。",
      ],
      correct: true,
      reasons: [
        { text: "30年が基本で、長い定めはその期間になるから", correct: true },
        { text: "30年を超える期間は、定めても30年になるから", correct: false },
        { text: "期間を定めなければ、存続期間は20年になるから", correct: false },
      ],
      explanation:
        "その通り(3条)。",
    },
    {
      segments: [
        "借地契約を更新する際に期間を定めなかった場合、借地権の設定後の最初の更新の期間は、",
        "更新の日から10年となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "最初の更新の期間は、20年だから", correct: true },
        { text: "更新後の期間は、いつも30年だから", correct: false },
        { text: "期間を定めなければ、更新されないから", correct: false },
      ],
      explanation:
        "誤り。20年です(4条)。",
    },
    {
      segments: [
        "借地権の存続期間が満了する場合、土地の上に建物がないときでも、借地権者が更新を請求すれば、",
        "従前の契約と同一の条件で契約を更新したものとみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "更新とみなすのは、建物がある場合に限られるから", correct: true },
        { text: "借地権者は、更新を請求することができないから", correct: false },
        { text: "更新は、地主が承諾した場合にだけ認められるから", correct: false },
      ],
      explanation:
        "誤り。建物がある場合に限ります(5条1項)。",
    },
    {
      segments: [
        "借地権者が借地上の建物を第三者に譲渡するため、不利となるおそれがないのに地主が賃借権の譲渡を承諾しない場合でも、",
        "裁判所は、承諾に代わる許可を与えることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "申立てがあれば、裁判所は代わりの許可を与えられるから", correct: true },
        { text: "賃借権の譲渡には、承諾が必要ないから", correct: false },
        { text: "許可を申し立てるのは、建物の譲受人だけだから", correct: false },
      ],
      explanation:
        "誤り。与えられます(19条1項)。",
    },
  ],
};
