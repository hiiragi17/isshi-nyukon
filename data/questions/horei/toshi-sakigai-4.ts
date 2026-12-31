import type { Question } from "@/types";

/** q678 都市計画事業の制限と先買い(都市計画法52条の2・52条の3・65条・67条)。Issue #1302 */
export const toshiSakigai4: Question = {
  id: "q678",
  topicId: "q288",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q678 参照",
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
  law: "都市計画法52条の2・52条の3・65条・67条",
  scenario:
    "都市計画事業の制限と先買いに関して判定せよ。",
  lesson: [
    "予定区域の制限。形質の変更、建築などは知事等の許可が必要(52条の2)。届出をした者は一定期間、譲り渡せない(52条の3)。",
    "事業地の制限。障害となる形質変更・建築のほか、移動の容易でない物件の設置・堆積も許可制(65条1項)。",
  ],
  choices: [
    {
      segments: [
        "事業地内の土地建物等の全部又は一部が文化財保護法46条の適用を受けるものである場合、その有償譲渡について、67条1項の届出をする必要はない。",
      ],
      correct: true,
      reasons: [
        { text: "文化財保護法46条の適用を受けるものは届出の対象外だから", correct: true },
        { text: "文化財も通常どおり届出するから", correct: false },
        { text: "文化財は譲渡できないから", correct: false },
      ],
      explanation:
        "文化財保護法46条の適用を受けるものは、届出が不要です。根拠: 67条1項ただし書",
    },
    {
      segments: [
        "都市計画事業の認可の告示後、事業地内で、事業の障害となるおそれがある政令で定める移動の容易でない物件の堆積を行おうとする者は、都道府県知事等の許可を受けなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "移動の容易でない物件の堆積も許可の対象だから", correct: true },
        { text: "建築だけが許可の対象だから", correct: false },
        { text: "施行者への届出で足りるから", correct: false },
      ],
      explanation:
        "動かしにくい物の堆積も、知事等の許可が必要です。根拠: 65条1項",
    },
    {
      segments: [
        "市街地開発事業等予定区域内の土地建物等の有償譲渡の届出をした者は、施行予定者が買い取る旨を通知できる期間(買い取らない旨の通知があったときは、その時まで)は、その土地建物等を譲り渡してはならない。",
      ],
      correct: true,
      reasons: [
        { text: "届出後の一定期間は譲渡できないから", correct: true },
        { text: "届出をすればすぐ譲渡できるから", correct: false },
        { text: "譲渡の制限は1年続くから", correct: false },
      ],
      explanation:
        "届出をした者は、一定の期間は譲り渡せません。根拠: 52条の3第4項",
    },
    {
      segments: [
        "市街地開発事業等予定区域内で土地の形質の変更を行おうとする者は、",
        "建築物の建築を伴わなければ、知事等の許可を受ける必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "形質の変更そのものが許可の対象だから", correct: true },
        { text: "形質の変更は施行者への届出で足りるから", correct: false },
        { text: "予定区域では形質の変更は全面禁止だから", correct: false },
      ],
      explanation:
        "土地の形質の変更は、それだけで知事等の許可が必要です。根拠: 52条の2第1項",
    },
  ],
};
