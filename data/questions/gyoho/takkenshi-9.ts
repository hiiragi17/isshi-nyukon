import type { Question } from "@/types";

/** q780 宅建士(登録・宅建士証)(宅建業法19条の2・20条・21条)。Issue #1408 */
export const takkenshi9: Question = {
  id: "q780",
  topicId: "q16",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q780 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建士(登録・宅建士証)",
  law: "宅建業法19条の2・20条・21条",
  scenario:
    "宅地建物取引士の登録の移転と届出に関して判定せよ。",
  lesson: [
    "勤務先が他県なら登録の移転を申請できる(任意)。事務禁止の期間中はできない。登録事項の変更は遅滞なく申請する。死亡は相続人が知った日から30日以内に届け出る。",
  ],
  choices: [
    {
      segments: [
        "登録を受けている者は、他の都道府県の宅建業者の事務所の業務に従事しようとするときは、登録の移転を申請することができる。",
      ],
      correct: true,
      reasons: [
        { text: "勤務先が他県なら移転を申請できるから", correct: true },
        { text: "住所が変われば移転できるから", correct: false },
        { text: "移転は必ず申請しなければならないから", correct: false },
      ],
      explanation:
        "他県の事務所で働くときは、移転を申請できます。根拠: 19条の2",
    },
    {
      segments: [
        "登録を受けている者が死亡した場合、相続人は、死亡の事実を知った日から30日以内に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "死亡の届出は知った日から30日以内だから", correct: true },
        { text: "死亡の日から30日以内だから", correct: false },
        { text: "届出の義務者は宅建業者だから", correct: false },
      ],
      explanation:
        "相続人は、知った日から30日以内に届け出ます。根拠: 21条1号",
    },
    {
      segments: [
        "登録を受けている者は、登録を受けている事項に変更があったときは、遅滞なく、変更の登録を申請しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "変更の登録は遅滞なく申請するから", correct: true },
        { text: "30日以内であればよいから", correct: false },
        { text: "宅建士証の更新の時にまとめて申請するから", correct: false },
      ],
      explanation:
        "変更があれば、遅滞なく変更の登録を申請します。根拠: 20条",
    },
    {
      segments: [
        "事務の禁止の処分を受け、その禁止の期間が満了していない者も、",
        "勤務先が他の都道府県に変われば、登録の移転を申請することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "事務禁止の期間中は移転を申請できないから", correct: true },
        { text: "知事の承諾があれば移転できるから", correct: false },
        { text: "移転すれば禁止が解けるから", correct: false },
      ],
      explanation:
        "事務禁止の期間中は、登録の移転を申請できません。根拠: 19条の2ただし書",
    },
  ],
};
