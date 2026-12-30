import type { Question } from "@/types";

/** q442 遊休土地(国土利用計画法23条・28条・32条)。Issue #848 */
export const yuukyuuTochi3: Question = {
  id: "q442",
  topicId: "q287",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の5問 q440〜q444 を進めてください。これまでと同じく原文を確認して verified: true にし、レビューが通ったらマージまでお願いします。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q442 参照",
  },
  lawVersion: {
    revisionId: "349AC1000000092_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-01)が基準日と一致しないため checked とする。",
  },
  category: "法令上の制限",
  topic: "遊休土地",
  law: "国土利用計画法23条・28条・32条",
  scenario:
    "国土利用計画法の遊休土地に関する措置について、次の記述を判定せよ。",
  lesson: [
    "市町村長の関与。市町村長は、要件に当たる土地があるとき、知事に通知をすべきと申し出られる。知事は、市街化区域の土地について通知したら、市町村長にも知らせる(28条2項・3項)。",
    "面積と協議。規制区域・監視区域以外では、面積の要件は事後届出と同じ基準で、市街化区域は2,000㎡以上(28条1項)。買取りの協議は通知の日から6週間(32条2項)。",
  ],
  choices: [
    {
      segments: [
        "市町村長は、当該市町村の区域内の土地のうちに遊休土地の要件に該当するものがあるときは、都道府県知事に対し、遊休土地である旨の通知をすべきことを申し出ることができる。",
      ],
      correct: true,
      reasons: [
        { text: "市町村長は、通知をすべき旨を申し出られるから", correct: true },
        { text: "市町村長には、遊休土地に関する権限がないから", correct: false },
        { text: "申出ができるのは、土地の所有者だけだから", correct: false },
      ],
      explanation:
        "その通り(28条2項)。",
    },
    {
      segments: [
        "都道府県知事は、市街化区域に所在する土地について遊休土地である旨の通知をしたときは、遅滞なく、その旨をその土地が所在する市町村の長に通知しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "市街化区域の土地は、市町村長にも知らせるから", correct: true },
        { text: "知事の通知は、所有者にだけすれば足りるから", correct: false },
        { text: "市町村長への通知は、国土交通大臣がするから", correct: false },
      ],
      explanation:
        "その通り(28条3項)。",
    },
    {
      segments: [
        "遊休土地の買取りの協議を行う者として定められた地方公共団体等は、その旨の通知があった日から起算して6週間を経過する日までの間、通知を受けた者と買取りの協議を行うことができる。",
      ],
      correct: true,
      reasons: [
        { text: "協議できる期間は、通知の日から6週間だから", correct: true },
        { text: "協議には、期間の制限がないから", correct: false },
        { text: "協議できるのは、通知の日から2週間だから", correct: false },
      ],
      explanation:
        "その通り(32条2項)。",
    },
    {
      segments: [
        "規制区域及び監視区域以外の区域のうち市街化区域では、遊休土地の面積の要件は、",
        "一団の土地で5,000平方メートル以上である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "市街化区域は、2,000平方メートル以上だから", correct: true },
        { text: "面積の要件は、定められていないから", correct: false },
        { text: "市街化区域では、10,000平方メートル以上だから", correct: false },
      ],
      explanation:
        "誤り。2,000平方メートル以上です(28条1項)。",
    },
  ],
};
