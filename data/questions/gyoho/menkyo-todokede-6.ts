import type { Question } from "@/types";

/** q647 免許の届出・免許換え(変更・廃業・取引結了)(宅建業法7条・11条)。Issue #1302 */
export const menkyoTodokede6: Question = {
  id: "q647",
  topicId: "q72",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q647 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許の届出・免許換え(変更・廃業・取引結了)",
  law: "宅建業法7条・11条",
  scenario:
    "宅地建物取引業者の免許換えと廃業等の届出に関して、次の記述を判定せよ。",
  lesson: [
    "免許換え。知事免許の業者が二以上の都道府県に事務所を持つことになって大臣免許を受けたときは、従前の免許は効力を失う(7条1項)。",
    "廃業等。死亡は相続人が知った日から30日以内に届け出る。合併消滅は元の代表役員、破産は破産管財人が届け出る(11条1項)。",
  ],
  choices: [
    {
      segments: [
        "甲県知事の免許を受けた業者が、乙県にも事務所を設けるため国土交通大臣の免許を受けたときは、甲県知事の免許は効力を失う。",
      ],
      correct: true,
      reasons: [
        { text: "大臣免許を受けると従前の免許は失効するから", correct: true },
        { text: "両方の免許が併存するから", correct: false },
        { text: "甲県知事に返納するまで有効だから", correct: false },
      ],
      explanation:
        "新しい免許を受けると、前の免許は効力を失います。根拠: 7条1項3号",
    },
    {
      segments: [
        "業者が死亡した場合、その相続人は、",
        "死亡の日から30日以内に、免許権者に届け出なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "死亡を知った日から30日以内だから", correct: true },
        { text: "死亡の日から起算するから", correct: false },
        { text: "90日以内だから", correct: false },
      ],
      explanation:
        "相続人の届出は、死亡を知った日から30日以内です。根拠: 11条1項1号",
    },
    {
      segments: [
        "法人である業者が合併により消滅した場合、",
        "存続会社の代表役員が、その旨を届け出なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "消滅した法人の代表役員であった者が届け出るから", correct: true },
        { text: "存続会社が届け出るから", correct: false },
        { text: "破産管財人が届け出るから", correct: false },
      ],
      explanation:
        "消滅した法人の元代表役員が届け出ます。根拠: 11条1項2号",
    },
    {
      segments: [
        "業者について破産手続開始の決定があった場合、",
        "その法人を代表する役員が、その旨を届け出なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "破産管財人が届け出るから", correct: true },
        { text: "代表役員が届け出るから", correct: false },
        { text: "裁判所が通知するから", correct: false },
      ],
      explanation:
        "破産では、破産管財人が届け出ます。根拠: 11条1項3号",
    },
  ],
};
