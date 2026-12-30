import type { Question } from "@/types";

/** q438 公有地拡大推進法(公有地の拡大の推進に関する法律4条・5条・6条・8条)。Issue #848 */
export const kouhakuHou3: Question = {
  id: "q438",
  topicId: "q286",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の5問(q435〜q439)を進めてください。これまでの流れ(確認して verified: true、レビューを通ったらマージ)の範囲です。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q438 参照",
  },
  lawVersion: {
    revisionId: "347AC0000000066_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "法令上の制限",
  topic: "公有地拡大推進法",
  law: "公有地の拡大の推進に関する法律4条・5条・6条・8条",
  scenario:
    "公有地の拡大の推進に関する法律について、次の記述を判定せよ。",
  lesson: [
    "届出と申出。町村の区域内の土地は、町村の長を経由して知事に届け出る。買取り希望の申出をした者は、一定の期間、4条1項の届出が不要になる(4条・5条)。",
    "通知と譲渡の制限。買取りを希望する団体がないときは、直ちに通知する。通知がないまま3週間の通知期間が過ぎた場合、届出の日から3週間は他へ譲れない(6条・8条)。",
  ],
  choices: [
    {
      segments: [
        "土地の買取りを希望する旨の申出をした者は、その申出に係る土地について、8条の期間が経過した日の翌日から起算して1年を経過する日までは、4条1項の届出をする必要がない。",
      ],
      correct: true,
      reasons: [
        { text: "申出をした者には、一定期間、届出の規定を適用しないから", correct: true },
        { text: "申出をしても、譲渡のたびに届出が必要だから", correct: false },
        { text: "届出が不要になる期間は、ないから", correct: false },
      ],
      explanation:
        "その通り(5条2項)。",
    },
    {
      segments: [
        "届出があった土地の買取りを希望する地方公共団体等がないときは、都道府県知事又は市長は、届出をした者に対し、直ちにその旨を通知しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "団体がないときは、直ちに通知するから", correct: true },
        { text: "団体がないときは、何も通知しなくてよいから", correct: false },
        { text: "通知は、届出から3か月を過ぎてから行うから", correct: false },
      ],
      explanation:
        "その通り(6条3項)。",
    },
    {
      segments: [
        "届出をした者は、通知の期間内に6条1項又は3項の通知がなかった場合、届出をした日から起算して3週間を経過する日までは、その土地を地方公共団体等以外の者に譲り渡してはならない。",
      ],
      correct: true,
      reasons: [
        { text: "通知がないときは、3週間の経過まで譲れないから", correct: true },
        { text: "通知がなければ、直ちに譲れるから", correct: false },
        { text: "通知がないと、譲渡は永久に禁止されるから", correct: false },
      ],
      explanation:
        "その通り(8条3号)。",
    },
    {
      segments: [
        "町村の区域内にある土地について4条1項の届出をするときは、",
        "町村の長に届け出れば足り、都道府県知事への届出は必要ない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "町村の長を経由して、知事に届け出るから", correct: true },
        { text: "届出先は、国土交通大臣だから", correct: false },
        { text: "町村の区域内の土地は、届出の対象外だから", correct: false },
      ],
      explanation:
        "誤り。町村長を経由して知事に届け出ます(4条1項)。",
    },
  ],
};
