import type { Question } from "@/types";

/** q443 都市計画事業の制限と先買い(都市計画法52条の2・52条の4・57条・68条)。Issue #848 */
export const toshiSakigai3: Question = {
  id: "q443",
  topicId: "q288",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の5問 q440〜q444 を進めてください。これまでと同じく原文を確認して verified: true にし、レビューが通ったらマージまでお願いします。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q443 参照",
  },
  lawVersion: {
    revisionId: "343AC0000000100_20250604_507AC0000000051",
    verifiedAgainst: "2025-06-04",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-04)が基準日と一致しないため checked とする。",
  },
  category: "法令上の制限",
  topic: "都市計画事業の制限と先買い",
  law: "都市計画法52条の2・52条の4・57条・68条",
  scenario:
    "都市計画の区域内などの土地について、次の記述を判定せよ。",
  lesson: [
    "予定区域。建築などには原則として知事等の許可が要る。国は、知事等との協議の成立で許可があったとみなす(52条の2)。土地の所有者は、原則として施行予定者に時価での買取りを請求できる(52条の4)。",
    "先買いと買取請求。事業予定地では、公告の日の翌日から10日を過ぎた後、土地を有償で譲るには知事等への届出が要る(57条2項)。収用の手続が保留された事業地の土地の所有者は、原則として時価での買取りを請求できる(68条)。",
  ],
  choices: [
    {
      segments: [
        "市街地開発事業等予定区域内の土地の所有者は、本来の都市施設などの都市計画の告示がされる前で、土地に他人の権利も建物などもないときは、施行予定者に対し、その土地を時価で買い取るべきことを請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "予定区域の土地の所有者は、時価での買取りを請求できるから", correct: true },
        { text: "予定区域には、買取請求の制度がないから", correct: false },
        { text: "請求の相手は、国土交通大臣だから", correct: false },
      ],
      explanation:
        "その通り(52条の4)。",
    },
    {
      segments: [
        "市街地開発事業の事業予定地内の土地(建物などが定着していないもの)を、57条1項の公告の日の翌日から起算して10日を経過した後に有償で譲り渡そうとする者は、原則として、",
        "都道府県知事等の許可を受けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "必要なのは、知事等への届出だから", correct: true },
        { text: "土地の譲渡には、何の制限もないから", correct: false },
        { text: "市町村長の同意を得ることが必要だから", correct: false },
      ],
      explanation:
        "誤り。届出が必要です(57条2項)。",
    },
    {
      segments: [
        "収用の手続が保留されている事業地内の土地の所有者は、土地に他人の権利も建物などもなくても、",
        "施行者に対し、その土地を時価で買い取るべきことを請求することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "所有者は、時価での買取りを請求できるから", correct: true },
        { text: "買取りの請求は、予定区域だけの制度だから", correct: false },
        { text: "保留された土地は、事業の対象から外れるから", correct: false },
      ],
      explanation:
        "誤り。請求できます(68条1項)。",
    },
    {
      segments: [
        "市街地開発事業等予定区域内で国が、許可を要する建築物の建築を行おうとする場合は、",
        "都道府県知事等と協議をすることなく、建築することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "国は、知事等との協議が成立する必要があるから", correct: true },
        { text: "国の建築には、知事等の許可の申請が必要だから", correct: false },
        { text: "国の行う建築は、すべて禁止されるから", correct: false },
      ],
      explanation:
        "誤り。協議の成立が必要です(52条の2第2項)。",
    },
  ],
};
