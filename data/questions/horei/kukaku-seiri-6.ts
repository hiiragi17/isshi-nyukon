import type { Question } from "@/types";

/** q251 換地処分の方法と公告・総代会(○1つ) */
export const kukakuSeiri6: Question = {
  id: "q251",
  topicId: "q50",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #856)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認したらtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q251",
  },
  lawVersion: {
    revisionId: "329AC0000000119_20250601_504AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-06-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "法令上の制限",
  topic: "土地区画整理",
  law: "土地区画整理法36条・103条・104条",
  scenario: "土地区画整理法に関する次の記述を判定せよ。",
  lesson: [
    "換地処分は、関係権利者に換地計画の関係事項を通知して行う。公告をするのは国土交通大臣又は都道府県知事。",
    "組合員が100人を超える組合は、総代会を設けることができる。理事・監事の選挙は総会の権限に残る。",
    "行使する利益がなくなった地役権は、換地処分の公告の日が終了した時に消滅する。",
  ],
  choices: [
    {
      segments: [
        "換地処分は、",
        "関係権利者に、換地計画において定められた関係事項を通知してするものとする。",
      ],
      correct: true,
      reasons: [
        {
          text: "換地処分は、通知によって行うと定められているから",
          correct: true,
        },
        {
          text: "換地処分は、登記をすることによって行うから",
          correct: false,
        },
        {
          text: "換地処分は、公告だけで行い、通知はしないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。相手に知らせる方法で行います(103条1項)。",
    },
    {
      segments: [
        "都道府県ではない組合が換地処分をした場合、",
        "換地処分があった旨の公告は、その組合が行う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "届出を受けた都道府県知事が公告するから",
          correct: true,
        },
        {
          text: "公告は、市町村長が行うから",
          correct: false,
        },
        {
          text: "組合施行では、公告は行われないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。組合は知事に届け出て、公告は知事がします(103条3項・4項)。",
    },
    {
      segments: [
        "組合員の数が100人を超える組合は、",
        "総会に代わってその権限を行わせるための総代会を、必ず設けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "総代会は、設けることができるとされているから",
          correct: true,
        },
        {
          text: "総代会は、組合員が500人を超えないと設けられないから",
          correct: false,
        },
        {
          text: "組合には、総代会を置くことができないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。総代会は任意です(36条1項)。",
    },
    {
      segments: [
        "土地区画整理事業の施行により行使する利益がなくなった地役権は、",
        "換地処分の公告があった後も、従前の宅地の上に存続する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "利益がなくなった地役権は、公告の日が終了した時に消滅するから",
          correct: true,
        },
        {
          text: "地役権は、利益の有無にかかわらず換地に移るから",
          correct: false,
        },
        {
          text: "地役権は、公告の日の翌日に施行者が取得するから",
          correct: false,
        },
      ],
      explanation:
        "誤り。使う意味がなくなった地役権は消えます(104条5項)。",
    },
  ],
};
