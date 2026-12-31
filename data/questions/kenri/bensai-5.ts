import type { Question } from "@/types";

/** q659 弁済(第三者弁済・受領権者としての外観・代物弁済・供託)(民法474条・478条・479条・482条)。Issue #1302 */
export const bensai5: Question = {
  id: "q659",
  topicId: "q79",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q659 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "弁済(第三者弁済・受領権者としての外観・代物弁済・供託)",
  law: "民法474条・478条・479条・482条",
  scenario:
    "Bは、Aに対して金銭債務を負っている。弁済に関して判定せよ。",
  lesson: [
    "第三者弁済。正当な利益のない第三者は債務者の意思に反して弁済できない。債権者が知らなければ別(474条2項)。",
    "受領権限と代物弁済。受領権者の外観を有する者への善意無過失の弁済は有効(478条)。それ以外の受領権限のない者への弁済は債権者が利益を受けた限度で有効。代物弁済は給付して効力を生じる(479条・482条)。",
  ],
  choices: [
    {
      segments: [
        "Bの債務の保証人Cは、Bの意思に反していても、Bの債務を弁済することができる。",
      ],
      correct: true,
      reasons: [
        { text: "保証人は弁済に正当な利益を有するから", correct: true },
        { text: "第三者は債務者の意思に反して弁済できないから", correct: false },
        { text: "保証人は債権者の同意がなければ弁済できないから", correct: false },
      ],
      explanation:
        "保証人は正当な利益があるので、意思に反しても弁済できます。根拠: 474条1項・2項",
    },
    {
      segments: [
        "Bが受領権限のないCに弁済した場合、Aがこれによって利益を受けたときは、",
        "受領権者としての外観がなくても、その弁済は全額について当然に有効となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "利益を受けた限度でのみ効力があるから", correct: true },
        { text: "外観がなければ一切効力がないから", correct: false },
        { text: "利益の有無にかかわらず無効だから", correct: false },
      ],
      explanation:
        "権限のない人への弁済は、債権者が利益を受けた範囲だけ有効です。根拠: 479条",
    },
    {
      segments: [
        "BがAと代物弁済の契約をした場合、",
        "約束しただけで他の給付をしなくても、債務は消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "代わりの給付をして初めて弁済の効力が生じるから", correct: true },
        { text: "代物弁済は公正証書が必要だから", correct: false },
        { text: "代物弁済は裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "代わりの物を実際に給付して、はじめて債務が消えます。根拠: 482条",
    },
    {
      segments: [
        "Bの債務につき、当事者が第三者の弁済を禁止する意思表示をしていた場合でも、",
        "保証人でない第三者Dは、Bの委託があれば、当然に弁済することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "第三者弁済の禁止の意思表示があれば第三者は弁済できないから", correct: true },
        { text: "委託があれば禁止は効かないから", correct: false },
        { text: "禁止の意思表示は無効だから", correct: false },
      ],
      explanation:
        "当事者が禁止していれば、第三者は弁済できません。根拠: 474条4項",
    },
  ],
};
