/**
 * 読み物と、同じ論点(topicId)の問題の `lawVersion` の突き合わせ(#426)。
 *
 * 年度更新の機械チェック(`data/questions/integrity.test.ts` の #133)は、問題の
 * `lawVersion.examBasisDate` だけを見ている。読み物には問題と同じ論点の条文・数値が
 * 書かれているので、問題だけを更新して読み物を直し忘れても、それまでのテストは通っていた。
 *
 * ここでは、読み物の `lawVersion` と、同じ topicId の問題の `lawVersion` を項目ごとに比べる。
 * 読み物と問題で扱う条文や照合の経緯が違い、値が食い違うのが正しい組もあるので、
 * そうした組は `LAW_VERSION_SYNC_EXCEPTIONS` に、**食い違っている値そのもの**と理由を記録する。
 * どちらか一方の値が変わると、記録した食い違いと一致しなくなって落ちる——
 * つまり「問題を更新したのに読み物を直し忘れた」(またはその逆)を検出できる。
 *
 * 読み物すべてを年度更新の機械チェックの対象にする案(#426 の案A)は採らない。
 * 年度が変わった瞬間に全部の読み物がいっせいに落ち、再確認の負担が重いため。
 */
import { describe, expect, it } from "vitest";
import type { LawVersion, Question, Reading } from "@/types";
import { QUESTIONS } from "@/data/questions";
import { READINGS } from "@/data/readings";

/** 比べる項目。revisionId と verifiedAgainst は対で動くので両方見る */
const FIELDS = ["examBasisDate", "revisionId", "verifiedAgainst", "driftChecked"] as const;
type Field = (typeof FIELDS)[number];
type FieldDiff = { reading: string | undefined; question: string | undefined };
type LawVersionDiff = Partial<Record<Field, FieldDiff>>;

/** 読み物と問題の lawVersion の食い違い(一致する項目は含めない) */
function lawVersionDiff(reading?: LawVersion, question?: LawVersion): LawVersionDiff {
  const diff: LawVersionDiff = {};
  for (const f of FIELDS) {
    const r = reading?.[f];
    const q = question?.[f];
    if (r !== q) diff[f] = { reading: r, question: q };
  }
  return diff;
}

const topicOf = (q: Question) => q.topicId ?? q.id;

/** 読み物ごとの、同じ topicId の問題との組 */
function pairs(readings: Iterable<Reading>, questions: Question[]) {
  const out: { key: string; reading: Reading; question: Question }[] = [];
  for (const reading of readings) {
    for (const question of questions.filter((q) => topicOf(q) === reading.topicId)) {
      out.push({ key: `${reading.topicId}/${question.id}`, reading, question });
    }
  }
  return out;
}

/** 記録と一致しない食い違いがある組の一覧 */
function unexpectedDiffs(
  readings: Iterable<Reading>,
  questions: Question[],
  exceptions: Record<string, { diff: LawVersionDiff }>,
) {
  return pairs(readings, questions)
    .map(({ key, reading, question }) => ({
      key,
      diff: lawVersionDiff(reading.lawVersion, question.lawVersion),
    }))
    .filter(({ key, diff }) => {
      const expected = exceptions[key]?.diff ?? {};
      return JSON.stringify(diff) !== JSON.stringify(normalize(expected));
    });
}

/** 記録の項目順を FIELDS の順にそろえる(比較を項目の書き順に依存させない) */
function normalize(diff: LawVersionDiff): LawVersionDiff {
  const out: LawVersionDiff = {};
  for (const f of FIELDS) if (diff[f]) out[f] = diff[f];
  return out;
}

/**
 * 読み物と問題の lawVersion が食い違っていてよい組(キーは `topicId/問題ID`)。
 *
 * `diff` には、食い違っている項目の**現在の値**を両側とも書く。どちらかの値が変わったら
 * テストが落ちるので、そのときは、読み物と問題の両方を見直したうえで、ここを書き直す
 * (または食い違いが解消したなら消す)。理由のない登録はしない。
 */
const LAW_VERSION_SYNC_EXCEPTIONS: Record<string, { diff: LawVersionDiff; reason: string }> = {
  "q12/q771": {
    diff: {"revisionId":{"reading":"327AC1000000176_20260401_507AC0000000068","question":"332M50004000012_20260401_507M60000802002"}},
    reason:
      "読み物は宅建業法(法律)の版、q771 は施行規則の版を記録している。",
  },
  "q28/q785": {
    diff: {"revisionId":{"reading":"325AC0000000226_20260605_508AC0000000031","question":"325AC0000000226_20260401_508AC0000000002"},"verifiedAgainst":{"reading":"2026-06-05","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2027-01-01 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q52/q786": {
    diff: {"revisionId":{"reading":"332AC0000000026_20260625_508AC0000000012","question":"332AC0000000026_20260401_508AC0000000012"},"verifiedAgainst":{"reading":"2026-06-25","question":"2026-04-01"},"driftChecked":{"reading":"analysed","question":"not_required"}},
    reason:
      "問題は 2027-01-01 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q57/q788": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"337AC0000000134_20250601_504AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2025-06-01"}},
    reason:
      "問題は 2027-01-01 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q34/q799": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q65/q790": {
    diff: {"driftChecked":{"reading":"unchecked","question":"not_required"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q6/q794": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q12/q830": {
    diff: {"revisionId":{"reading":"327AC1000000176_20260401_507AC0000000068","question":"332M50004000012_20260401_507M60000802002"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q34/q837": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q28/q846": {
    diff: {"revisionId":{"reading":"325AC0000000226_20260605_508AC0000000031","question":"325AC0000000226_20260401_508AC0000000002"},"verifiedAgainst":{"reading":"2026-06-05","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q52/q847": {
    diff: {"revisionId":{"reading":"332AC0000000026_20260625_508AC0000000012","question":"332AC0000000026_20260401_508AC0000000012"},"verifiedAgainst":{"reading":"2026-06-25","question":"2026-04-01"},"driftChecked":{"reading":"analysed","question":"not_required"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q77/q848": {
    diff: {"revisionId":{"reading":"325AC0000000073_20260401_506AC0000000008","question":"332AC0000000026_20260401_508AC0000000012"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q57/q849": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"337AC0000000134_20250601_504AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2025-06-01"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q65/q842": {
    diff: {"driftChecked":{"reading":"unchecked","question":"not_required"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q31/q834": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q12/q851": {
    diff: {"revisionId":{"reading":"327AC1000000176_20260401_507AC0000000068","question":"332M50004000012_20260401_507M60000802002"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q5/q859": {
    diff: {"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-07-01","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q28/q866": {
    diff: {"revisionId":{"reading":"325AC0000000226_20260605_508AC0000000031","question":"325AC0000000226_20260401_508AC0000000002"},"verifiedAgainst":{"reading":"2026-06-05","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q52/q869": {
    diff: {"revisionId":{"reading":"332AC0000000026_20260625_508AC0000000012","question":"332AC0000000026_20260401_508AC0000000012"},"verifiedAgainst":{"reading":"2026-06-25","question":"2026-04-01"},"driftChecked":{"reading":"analysed","question":"not_required"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q56/q825": {
    diff: {"driftChecked":{"reading":"unchecked","question":"checked"},"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"325CO0000000338_20251201_507CO0000000377"},"verifiedAgainst":{"reading":undefined,"question":"2025-12-01"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q78/q812": {
    diff: {"revisionId":{"reading":"332M50004000012_20260401_507M60000802002","question":"327AC1000000176_20260401_507AC0000000068"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q11/q815": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"},"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2026-04-01"}},
    reason:
      "問題は 2027-01-02 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q31/q774": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2027-01-01 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q34/q649": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2026-12-31 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q65/q636": {
    diff: {"driftChecked":{"reading":"unchecked","question":"not_required"}},
    reason:
      "問題は 2026-12-31 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q31/q645": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2026-12-31 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q6/q635": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2026-12-31 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q34/q605": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "q605 は版の施行日が基準日と一致するので not_required。読み物は当時の記録のまま。",
  },
  "q31/q604": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "q604 は版の施行日が基準日と一致するので not_required。読み物は当時の記録のまま。",
  },
  "q65/q594": {
    diff: {"driftChecked":{"reading":"unchecked","question":"not_required"}},
    reason:
      "問題は 2026-12-31 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q78/q608": {
    diff: {"revisionId":{"reading":"332M50004000012_20260401_507M60000802002","question":"327AC1000000176_20260401_507AC0000000068"}},
    reason:
      "読み物は施行規則の版、q608 は宅建業法(法律)の版を記録している。",
  },
  "q6/q593": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2026-12-31 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q11/q596": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は 2026-12-31 に asof=2026-04-01(法令基準日)の版で照合した。読み物は当時の記録のまま。",
  },
  "q70/q457": {
    diff: {"revisionId":{"reading":undefined,"question":"403AC0000000090_20230614_505AC0000000053"},"verifiedAgainst":{"reading":undefined,"question":"2023-06-14"},"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "読み物は原文の版の記録がなく unchecked。q457 は asof=2026-04-01 で取得した版を記録している。",
  },
  "q20/q440": {
    diff: {"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "q440 は 2026-12-30 に asof=2026-04-01 の版と見比べて checked にした。読み物は当時の記録のまま。",
  },
  "q11/q311": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "q311 は 2026-12-27 に AI が原文と見比べて版との関係を記録した。読み物は当時の記録のまま。",
  },
  "q65/q308": {
    diff: {"driftChecked":{"reading":"unchecked","question":"not_required"}},
    reason:
      "q308 は 2026-12-27 に AI が原文と見比べて版との関係を記録した。読み物は当時の記録のまま。",
  },
  "q6/q307": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "q307 は 2026-12-27 に AI が原文と見比べて版との関係を記録した。読み物は当時の記録のまま。",
  },
  "q31/q188": {
    diff: {
      driftChecked: { reading: "checked", question: "not_required" },
    },
    reason:
      "読み物は改正内容を確かめて checked、q188 は版の施行日が基準日と一致するので not_required。",
  },
  "q34/q89": {
    diff: {
      driftChecked: { reading: "checked", question: "not_required" },
    },
    reason:
      "q89 は宅建業法本則(70条・79条・84条)だけに依拠し、版の施行日が基準日と一致するので not_required。読み物は q34 と同じく行政手続法13条(基準日より前に施行された版)も引用するため checked。",
  },
  "q48/q97": {
    diff: {
      revisionId: { reading: "343AC0000000100_20250604_507AC0000000051", question: "343AC0000000100_20260527_508AC0000000023" },
      verifiedAgainst: { reading: "2025-06-04", question: "2026-05-27" },
    },
    reason:
      "q97 は都市計画法の別の条文(8条・15条・15条の2・18条)に依拠し、現行版(令和8年5月27日施行)を版として記録している(基準日時点の版との突き合わせの経緯は q97 の note)。読み物は q48 と同じ令和7年6月4日施行版を記録している。扱う条文と照合の経緯が違う。",
  },
  "q69/q98": {
    diff: {
      driftChecked: { reading: "unchecked", question: "checked" },
    },
    reason:
      "読み物は昭和55年建設省告示第1800号(採光の緩和)に依拠し、告示の基準日時点の版を特定できていないため unchecked。q98 は告示に依拠せず、建築基準法・同施行令の版で checked。",
  },
  "q28/q110": {
    diff: {
      revisionId: { reading: "325AC0000000226_20260605_508AC0000000031", question: "325AC0000000226_20260401_508AC0000000002" },
      verifiedAgainst: { reading: "2026-06-05", question: "2026-04-01" },
      driftChecked: { reading: "checked", question: "not_required" },
    },
    reason:
      "読み物と q28 は地方税法の令和8年6月5日施行版で照合し、基準日版と該当条が逐語一致することを確認して checked。q110・q167・q168 は基準日版(令和8年4月1日施行)そのもので照合したので not_required。照合に使った版が違うだけで、基準日時点の内容は同じことを確認済み。",
  },
  "q28/q167": {
    diff: {
      revisionId: { reading: "325AC0000000226_20260605_508AC0000000031", question: "325AC0000000226_20260401_508AC0000000002" },
      verifiedAgainst: { reading: "2026-06-05", question: "2026-04-01" },
      driftChecked: { reading: "checked", question: "not_required" },
    },
    reason:
      "読み物と q28 は地方税法の令和8年6月5日施行版で照合し、基準日版と該当条が逐語一致することを確認して checked。q110・q167・q168 は基準日版(令和8年4月1日施行)そのもので照合したので not_required。照合に使った版が違うだけで、基準日時点の内容は同じことを確認済み。",
  },
  "q28/q168": {
    diff: {
      revisionId: { reading: "325AC0000000226_20260605_508AC0000000031", question: "325AC0000000226_20260401_508AC0000000002" },
      verifiedAgainst: { reading: "2026-06-05", question: "2026-04-01" },
      driftChecked: { reading: "checked", question: "not_required" },
    },
    reason:
      "読み物と q28 は地方税法の令和8年6月5日施行版で照合し、基準日版と該当条が逐語一致することを確認して checked。q110・q167・q168 は基準日版(令和8年4月1日施行)そのもので照合したので not_required。照合に使った版が違うだけで、基準日時点の内容は同じことを確認済み。",
  },
  "q52/q111": {
    diff: {
      revisionId: { reading: "332AC0000000026_20260625_508AC0000000012", question: "332AC0000000026_20260401_508AC0000000012" },
      verifiedAgainst: { reading: "2026-06-25", question: "2026-04-01" },
      driftChecked: { reading: "analysed", question: "not_required" },
    },
    reason:
      "読み物と q52 は所得税法(令和8年6月25日施行版。analysed)。q111 は租税特別措置法36条の2(基準日版。not_required)に依拠しており、法令が違う。",
  },
  "q123/q124": {
    diff: {
      revisionId: { reading: "令和8年地価公示の概要(国土交通省、令和8年3月18日公表)", question: "年次別法人企業統計調査(令和7年度)結果の概要(財務省、令和8年9月1日公表)" },
    },
    reason:
      "統計。revisionId には代表の統計の公表資料を記録している。読み物と q123 は地価公示、q124 は法人企業統計で、代表している統計が違う。",
  },
  "q35/q122": {
    diff: {
      revisionId: { reading: "419AC0000000066_20251001_505AC0000000053", question: "411AC0000000081_20250601_504AC0000000068" },
      verifiedAgainst: { reading: "2025-10-01", question: "2025-06-01" },
    },
    reason:
      "q122 は品確法2条2項(令和7年6月1日施行版)を代表の版として記録している。読み物は q35・q175 と同じ住宅瑕疵担保履行法の版を代表にしている。",
  },
  "q65/q65": {
    diff: {
      examBasisDate: { reading: "2026-04-01", question: undefined },
      revisionId: { reading: "327AC1000000176_20260401_507AC0000000068", question: undefined },
      verifiedAgainst: { reading: "2026-04-01", question: undefined },
    },
    reason:
      "問題 q65 の lawVersion が未記録(版の記録を入れる前の問題)。読み物だけが版を記録している。",
  },
  "q31/q158": {
    diff: {
      driftChecked: { reading: "checked", question: "not_required" },
    },
    reason:
      "読み物と q31 は営業保証金規則5条(基準日より前に施行された版)も引用するため checked。q158 は宅建業法と同法施行令(どちらも基準日版)だけに依拠するので not_required。",
  },
  "q68/q68": {
    diff: {
      examBasisDate: { reading: "2026-04-01", question: undefined },
      revisionId: { reading: "129AC0000000089_20260401_506AC0000000033", question: undefined },
      verifiedAgainst: { reading: "2026-04-01", question: undefined },
      driftChecked: { reading: "not_required", question: "unchecked" },
    },
    reason:
      "問題 q68 の lawVersion が未記録(版の記録を入れる前の問題)。読み物と q105 は同じ版を記録している。",
  },
  "q67/q67": {
    diff: {
      examBasisDate: { reading: "2026-04-01", question: undefined },
      revisionId: { reading: "129AC0000000089_20260401_506AC0000000033", question: undefined },
      verifiedAgainst: { reading: "2026-04-01", question: undefined },
      driftChecked: { reading: "not_required", question: "unchecked" },
    },
    reason:
      "問題 q67 の lawVersion が未記録(版の記録を入れる前の問題)。読み物だけが版を記録している。",
  },
  "q20/q20": {
    diff: {
      driftChecked: { reading: "unchecked", question: "checked" },
    },
    reason:
      "読み物は38条1項・2項・4項を版の記載のない提示原文で引用しており、照合した版との一致が未確認のため unchecked。問題は照合した版の条文だけに依拠して checked。",
  },
  "q70/q70": {
    diff: {
      revisionId: { reading: undefined, question: "403AC0000000090_20260521" },
      verifiedAgainst: { reading: undefined, question: "2026-05-21" },
      driftChecked: { reading: "unchecked", question: "analysed" },
    },
    reason:
      "読み物が引用した原文(2026-10-06 提示)には版の記載がなく、版を記録していない(unchecked)。問題は令和8年5月21日施行版で照合し analysed。",
  },
  "q71/q71": {
    diff: {
      revisionId: { reading: undefined, question: "403AC0000000090_20260521" },
      verifiedAgainst: { reading: undefined, question: "2026-05-21" },
      driftChecked: { reading: "unchecked", question: "analysed" },
    },
    reason:
      "読み物が引用した原文(2026-10-06 提示)には版の記載がなく、版を記録していない(unchecked)。問題は令和8年5月21日施行版で照合し analysed。",
  },
  "q66/q66": {
    diff: {
      examBasisDate: { reading: "2026-04-01", question: undefined },
      revisionId: { reading: "129AC0000000089_20260401_506AC0000000033", question: undefined },
      verifiedAgainst: { reading: "2026-04-01", question: undefined },
      driftChecked: { reading: "not_required", question: "unchecked" },
    },
    reason:
      "問題 q66 の lawVersion が未記録(版の記録を入れる前の問題)。読み物だけが版を記録している。",
  },
  "q71/q198": {
    diff: {"revisionId":{"reading":undefined,"question":"403AC0000000090_20230614_505AC0000000053"},"verifiedAgainst":{"reading":undefined,"question":"2023-06-14"},"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "読み物が引用した原文には版の記載がなく、版を記録していない。q198 は e-Gov から取得した版で照合した。",
  },
  "q69/q222": {
    diff: {"driftChecked":{"reading":"unchecked","question":"not_required"}},
    reason:
      "読み物は採光緩和の告示(昭和55年建設省告示第1800号)について基準日時点の溶け込み現行版を特定できていないため unchecked。q222 はその告示に依拠せず、基準日版の法令で照合したので not_required。",
  },
  "q47/q229": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "読み物は、基準日と施行日が一致しない版の施行令(137条の18)にも依拠するので checked。q229 は基準日版の法律に依拠して not_required。",
  },
  "q28/q232": {
    diff: {"revisionId":{"reading":"325AC0000000226_20260605_508AC0000000031","question":"325AC0000000226_20260401_508AC0000000002"},"verifiedAgainst":{"reading":"2026-06-05","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "q232 は基準日版の法律に依拠する新規の問題。読み物は当時の版の記録のまま。",
  },
  "q29/q233": {
    diff: {"verifiedAgainst":{"reading":"2026-04-01","question":undefined},"driftChecked":{"reading":"not_required","question":"unchecked"}},
    reason:
      "q233 は通達など、基準日時点の版かを確かめていない資料に依拠するので unchecked。読み物は当時の記録のまま。",
  },
  "q29/q234": {
    diff: {"verifiedAgainst":{"reading":"2026-04-01","question":undefined},"driftChecked":{"reading":"not_required","question":"unchecked"}},
    reason:
      "q234 は通達など、基準日時点の版かを確かめていない資料に依拠するので unchecked。読み物は当時の記録のまま。",
  },
  "q51/q242": {
    diff: {"revisionId":{"reading":"342AC0000000035_20260401_507AC0000000052","question":"332AC0000000026_20260401_508AC0000000012"}},
    reason:
      "q242 は基準日版の法令に依拠する新規の問題。読み物は当時の記録のまま。",
  },
  "q52/q243": {
    diff: {"revisionId":{"reading":"332AC0000000026_20260625_508AC0000000012","question":"340AC0000000033_20260401_508AC0000000012"},"verifiedAgainst":{"reading":"2026-06-25","question":"2026-04-01"},"driftChecked":{"reading":"analysed","question":"not_required"}},
    reason:
      "q243 は基準日版の法令に依拠する新規の問題。読み物は当時の記録のまま。",
  },
  "q57/q244": {
    diff: {"driftChecked":{"reading":"checked","question":"unchecked"}},
    reason:
      "q244 は公正競争規約について基準日までの変更がないことを確かめていないので unchecked。読み物は当時の記録のまま。",
  },
  "q52/q302": {
    diff: {"revisionId":{"reading":"332AC0000000026_20260625_508AC0000000012","question":"332AC0000000026_20260401_508AC0000000012"},"verifiedAgainst":{"reading":"2026-06-25","question":"2026-04-01"},"driftChecked":{"reading":"analysed","question":"not_required"}},
    reason:
      "q302 は基準日版の措法41条の5に依拠する新規の問題。読み物は当時の記録のまま。",
  },
  "q57/q301": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"337AC0000000134_20250601_504AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2025-06-01"}},
    reason:
      "読み物は公正競争規約、q301 は景品表示法の版を記録している。",
  },
  "q56/q303": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"325CO0000000338_20251201_507CO0000000377"},"verifiedAgainst":{"reading":undefined,"question":"2025-12-01"},"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "q303 は建築基準法施行令の版に依拠する。読み物は法令の版を記録していない。",
  },
  "q56/q304": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"325CO0000000338_20251201_507CO0000000377"},"verifiedAgainst":{"reading":undefined,"question":"2025-12-01"},"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "q304 は建築基準法施行令の版に依拠する。読み物は法令の版を記録していない。",
  },
  "q31/q245": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "q245 は基準日版の法令に依拠する新規の問題。読み物は当時の記録のまま。",
  },
  "q69/q260": {
    diff: {"revisionId":{"reading":"325AC0000000201_20260401_507AC0000000068","question":"325CO0000000338_20251201_507CO0000000377"},"verifiedAgainst":{"reading":"2026-04-01","question":"2025-12-01"},"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "q260 は建築基準法施行令の版で照合した。読み物は建築基準法の版を記録している。",
  },
  "q47/q269": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "問題は版の施行日が基準日と一致するので not_required。読み物は checked のまま。",
  },
  "q71/q256": {
    diff: {"revisionId":{"reading":undefined,"question":"403AC0000000090_20230614_505AC0000000053"},"verifiedAgainst":{"reading":undefined,"question":"2023-06-14"},"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "q256 は基準日版の条文に当てて照合した新規の問題。読み物は版を記録していない。",
  },
  "q12/q249": {
    diff: {"revisionId":{"reading":"327AC1000000176_20260401_507AC0000000068","question":"332M50004000012_20260401_507M60000802002"}},
    reason:
      "q249 の答えは施行規則で決まるので、版は施行規則のもの。読み物は法律の版を記録している。",
  },
  "q70/q358": {
    diff: {"revisionId":{"reading":undefined,"question":"403AC0000000090_20230614_505AC0000000053"},"verifiedAgainst":{"reading":undefined,"question":"2023-06-14"},"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "読み物が引用した原文には版の記載がなく、版を記録していない。q358 は 2026-04-01 時点で取得した版(2023-06-14 施行)で照合した。",
  },
  "q20/q355": {
    diff: {"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "読み物は版の記載のない提示原文を引用しているので unchecked のまま。q355 は 2026-04-01 時点で取得した版の条文で照合して checked。",
  },
  "q6/q401": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "読み物は公正競争規約に依拠し(e-Gov の版と基準日の記録がない)、q401 は宅建業法の条文に依拠する。q401 は照合に用いた版の施行日が基準日と一致するので not_required。読み物は当時の記録のまま。",
  },
  "q11/q402": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "読み物は公正競争規約に依拠し(e-Gov の版と基準日の記録がない)、q402 は宅建業法の条文に依拠する。q402 は照合に用いた版の施行日が基準日と一致するので not_required。読み物は当時の記録のまま。",
  },
  "q11/q503": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "読み物は公正競争規約に依拠し(e-Gov の版と基準日の記録がない)、q503 は宅建業法の条文に依拠する。q503 は照合に用いた版の施行日が基準日と一致するので not_required。読み物は当時の記録のまま。",
  },
  "q34/q409": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "q409 は照合に用いた版の施行日が基準日と一致するので not_required。読み物は当時の記録のまま。",
  },
  "q20/q556": {
    diff: {"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "読み物は版の記載のない提示原文を引用しているので unchecked のまま。q556 は 2026-04-01 時点で取得した版の条文で照合して checked。",
  },
  "q70/q567": {
    diff: {"revisionId":{"reading":undefined,"question":"403AC0000000090_20230614_505AC0000000053"},"verifiedAgainst":{"reading":undefined,"question":"2023-06-14"},"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "読み物が引用した原文には版の記載がなく、版を記録していない。q567 は 2026-04-01 時点で取得した版(2023-06-14 施行)で照合した。",
  },
  "q34/q508": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "q508 は照合に用いた版の施行日が基準日と一致するので not_required。読み物は当時の記録のまま。",
  },
  "q71/q520": {
    diff: {"revisionId":{"reading":undefined,"question":"403AC0000000090_20230614_505AC0000000053"},"verifiedAgainst":{"reading":undefined,"question":"2023-06-14"},"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "q520 は asof=2026-04-01 で取得した版(施行日 2023-06-14)と照合したので checked。読み物には e-Gov の版の記録がなく unchecked。読み物は当時の記録のまま。",
  },
  "q7/q417": {
    diff: {"revisionId":{"reading":"325AC0000000201_20260401_507AC0000000068","question":"343AC0000000100_20250604_507AC0000000051"},"verifiedAgainst":{"reading":"2026-04-01","question":"2025-06-04"}},
    reason:
      "問題の revisionId と verifiedAgainst は都市計画法の版、読み物は建築基準法の版。",
  },
  "q78/q419": {
    diff: {"revisionId":{"reading":"332M50004000012_20260401_507M60000802002","question":"327AC1000000176_20260401_507AC0000000068"}},
    reason:
      "問題の revisionId は宅建業法、読み物は施行規則の版。",
  },
  "q65/q418": {
    diff: {"driftChecked":{"reading":"unchecked","question":"not_required"}},
    reason:
      "q418 は版の施行日が基準日と一致するので not_required。読み物は当時の記録のまま。",
  },
  "q90/q424": {
    diff: {"revisionId":{"reading":"332M50004000012_20260401_507M60000802002","question":"327AC1000000176_20260401_507AC0000000068"}},
    reason:
      "q424 の revisionId は宅建業法、読み物は施行規則の版。",
  },
  "q7/q670": {
    diff: {"revisionId":{"reading":"325AC0000000201_20260401_507AC0000000068","question":"343AC0000000100_20250604_507AC0000000051"},"verifiedAgainst":{"reading":"2026-04-01","question":"2025-06-04"}},
    reason:
      "問題の revisionId と verifiedAgainst は都市計画法の版、読み物は建築基準法の版。",
  },
  "q47/q673": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "q673 は版の施行日が基準日と一致するので not_required。読み物は当時の記録のまま。",
  },
  "q28/q684": {
    diff: {"revisionId":{"reading":"325AC0000000226_20260605_508AC0000000031","question":"325AC0000000226_20260401_508AC0000000002"},"verifiedAgainst":{"reading":"2026-06-05","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "q684 は基準日版の地方税法に依拠する新規の問題。読み物は当時の記録のまま。",
  },
  "q52/q686": {
    diff: {"revisionId":{"reading":"332AC0000000026_20260625_508AC0000000012","question":"332AC0000000026_20260401_508AC0000000012"},"verifiedAgainst":{"reading":"2026-06-25","question":"2026-04-01"},"driftChecked":{"reading":"analysed","question":"not_required"}},
    reason:
      "q686 は基準日版の租税特別措置法に依拠する新規の問題。読み物は当時の記録のまま。",
  },
  "q57/q689": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"337AC0000000134_20250601_504AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2025-06-01"}},
    reason:
      "読み物は公正競争規約、q689 は景品表示法の版を記録している。",
  },
  "q5/q690": {
    diff: {"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-07-01","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "読み物は報酬告示、q690 は宅建業法46条・47条の版を記録している。",
  },
  "q78/q698": {
    diff: {"revisionId":{"reading":"332M50004000012_20260401_507M60000802002","question":"327AC1000000176_20260401_507AC0000000068"}},
    reason:
      "読み物は施行規則、q698 は宅建業法37条の2の版を記録している。",
  },
  "q75/q696": {
    diff: {"revisionId":{"reading":"327AC1000000176_20260401_507AC0000000068","question":"332M50004000012_20260401_507M60000802002"}},
    reason:
      "読み物は宅建業法、q696 は施行規則17条の2の版を記録している。",
  },
  "q6/q694": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "読み物は表示規約、q694 は宅建業法の版を記録している。",
  },
  "q11/q695": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"327AC1000000176_20260401_507AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2026-04-01"},"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "読み物は表示規約、q695 は宅建業法の版を記録している。",
  },
  "q20/q704": {
    diff: {"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "読み物は未照合、q704 は基準日を指定して取得した版で照合した。",
  },
  "q70/q706": {
    diff: {"revisionId":{"reading":undefined,"question":"403AC0000000090_20230614_505AC0000000053"},"verifiedAgainst":{"reading":undefined,"question":"2023-06-14"},"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "読み物は未照合、q706 は借地借家法の版を記録している。",
  },
  "q71/q707": {
    diff: {"revisionId":{"reading":undefined,"question":"403AC0000000090_20230614_505AC0000000053"},"verifiedAgainst":{"reading":undefined,"question":"2023-06-14"},"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "読み物は未照合、q707 は借地借家法の版を記録している。",
  },
  "q1/q703": {
    diff: {"revisionId":{"reading":"129AC0000000089_20260401_506AC0000000033","question":"416AC0000000123_20260401_506AC0000000030"}},
    reason:
      "読み物は民法、q703 は不動産登記法5条の版を記録している。",
  },
  "q8/q720": {
    diff: {"revisionId":{"reading":"343AC0000000100_20250604_507AC0000000051","question":"349AC1000000092_20250601_504AC0000000068"},"verifiedAgainst":{"reading":"2025-06-04","question":"2025-06-01"}},
    reason:
      "読み物は都市計画法、q720 は国土利用計画法の版を記録している。",
  },
  "q7/q717": {
    diff: {"revisionId":{"reading":"325AC0000000201_20260401_507AC0000000068","question":"343AC0000000100_20250604_507AC0000000051"},"verifiedAgainst":{"reading":"2026-04-01","question":"2025-06-04"}},
    reason:
      "読み物は建築基準法、q717 は都市計画法の版を記録している。",
  },
  "q47/q719": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "q719 は版の施行日が基準日と一致するので not_required。",
  },
  "q28/q729": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"},"revisionId":{"reading":"325AC0000000226_20260605_508AC0000000031","question":"325AC0000000226_20260401_508AC0000000002"},"verifiedAgainst":{"reading":"2026-06-05","question":"2026-04-01"}},
    reason:
      "読み物は後の版、q729 は基準日の版で照合した。",
  },
  "q52/q727": {
    diff: {"driftChecked":{"reading":"analysed","question":"not_required"},"revisionId":{"reading":"332AC0000000026_20260625_508AC0000000012","question":"332AC0000000026_20260401_508AC0000000012"},"verifiedAgainst":{"reading":"2026-06-25","question":"2026-04-01"}},
    reason:
      "読み物は後の版、q727 は基準日の版で照合した。",
  },
  "q69/q745": {
    diff: {"revisionId":{"reading":"325AC0000000201_20260401_507AC0000000068","question":"325CO0000000338_20251201_507CO0000000377"},"verifiedAgainst":{"reading":"2026-04-01","question":"2025-12-01"},"driftChecked":{"reading":"unchecked","question":"checked"}},
    reason:
      "読み物は建築基準法、q745 は建築基準法施行令の版を記録している。",
  },
  "q57/q749": {
    diff: {"examBasisDate":{"reading":undefined,"question":"2026-04-01"},"revisionId":{"reading":undefined,"question":"337AC0000000134_20250601_504AC0000000068"},"verifiedAgainst":{"reading":"2024-10-01","question":"2025-06-01"}},
    reason:
      "読み物は以前の照合の記録、q749 は基準日の版の景品表示法で照合した。",
  },
  "q31/q730": {
    diff: {"driftChecked":{"reading":"checked","question":"not_required"}},
    reason:
      "q730 は版の施行日が基準日と一致するため not_required。",
  },
};

describe("読み物と同じ論点の問題の lawVersion(#426)", () => {
  it("すべての読み物に、同じ topicId の問題がある", () => {
    const orphans = [...READINGS.values()]
      .filter((r) => !QUESTIONS.some((q) => topicOf(q) === r.topicId))
      .map((r) => r.topicId);
    expect(orphans, "対応する問題が無い読み物").toEqual([]);
  });

  it("読み物の lawVersion が、同じ論点の問題と一致する(食い違いは記録したものだけ)", () => {
    const found = unexpectedDiffs(READINGS.values(), QUESTIONS, LAW_VERSION_SYNC_EXCEPTIONS);
    expect(
      found,
      [
        "読み物と同じ論点の問題とで、lawVersion が記録と違う形で食い違っている:",
        ...found.map(({ key, diff }) => `  ${key}: ${JSON.stringify(diff)}`),
        "",
        "すべきこと:",
        "1. 問題か読み物の一方だけを更新していないか確認する(年度更新・版の差し替え・数値の更新など)",
        "2. 更新漏れなら、もう一方も原文で見直して lawVersion を揃える(照合シートも併せて直す)",
        "3. 扱う条文や照合の経緯が違い、食い違うのが正しいなら、",
        "   LAW_VERSION_SYNC_EXCEPTIONS の該当の組を、現在の値と理由で書き直す",
      ].join("\n"),
    ).toEqual([]);
  });

  it("除外リストが監査可能な状態を保っている", () => {
    const keys = new Set(pairs(READINGS.values(), QUESTIONS).map((p) => p.key));
    for (const [key, { diff, reason }] of Object.entries(LAW_VERSION_SYNC_EXCEPTIONS)) {
      expect(keys.has(key), `除外リストの ${key} に対応する読み物と問題の組が無い`).toBe(true);
      expect(reason.trim(), `除外リストの ${key} に理由が書かれていない`).not.toBe("");
      // 食い違いが無い組を登録しても意味がない(解消したら消す)。
      expect(Object.keys(diff).length, `除外リストの ${key} に食い違いが書かれていない`).toBeGreaterThan(0);
    }
  });

  it("問題だけを更新すると、読み物の更新漏れとして検出する(検査自体の確認)", () => {
    // 食い違いの無い組の問題の examBasisDate だけを翌年度に進めると、検出される。
    const clean = pairs(READINGS.values(), QUESTIONS).find(
      ({ key, question }) =>
        !LAW_VERSION_SYNC_EXCEPTIONS[key] && question.lawVersion?.examBasisDate,
    );
    expect(clean, "食い違いの無い組").toBeDefined();
    const updated: Question = {
      ...clean!.question,
      lawVersion: { ...clean!.question.lawVersion, examBasisDate: "2099-04-01" },
    };
    const questions = QUESTIONS.map((q) => (q.id === updated.id ? updated : q));
    expect(
      unexpectedDiffs(READINGS.values(), questions, LAW_VERSION_SYNC_EXCEPTIONS).map((d) => d.key),
    ).toContain(clean!.key);

    // 食い違いを記録した組でも、記録した値から動けば検出される。
    const [exceptedKey] = Object.keys(LAW_VERSION_SYNC_EXCEPTIONS);
    const [, exceptedId] = exceptedKey.split("/");
    const q = QUESTIONS.find((x) => x.id === exceptedId)!;
    const moved = QUESTIONS.map((x) =>
      x.id === q.id ? { ...q, lawVersion: { ...q.lawVersion, examBasisDate: "2099-04-01" } } : x,
    );
    expect(
      unexpectedDiffs(READINGS.values(), moved, LAW_VERSION_SYNC_EXCEPTIONS).map((d) => d.key),
    ).toContain(exceptedKey);
  });
});
