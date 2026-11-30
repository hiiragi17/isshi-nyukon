// @vitest-environment jsdom
/**
 * 本試験形式の画面(①本試験形式 → ②全肢決着 → ③結果)の流れを UI 経由で固定する(#642)。
 *
 * 守ること:
 * - ①の正誤は、②の全肢の判定が終わる前に分からない(②の途中でも出さない)
 * - ①を選んだ時点で問題単位の記録を、②の肢を解き終えるたびに共通IDつきの肢の記録を保存する
 * - ③で「本試験なら正解/不正解」と、①の答えと②の判定の食い違いを示す
 */
import { describe, it, expect, vi, beforeEach, afterEach, type MockInstance } from "vitest";
import { render, screen, fireEvent, within, cleanup } from "@testing-library/react";
import { storage } from "@/lib/storage";
import { buildExamQuestion, chooseExamFormat } from "@/lib/exam-format";
import type { Question } from "@/types";
import { ExamFlow } from "./ExamFlow";

/** 肢1(0始まりで0)だけが○の4肢。形式は単一選択(「正しいものはどれか」)で、正解は選択肢0 */
function makeQuestion(revision?: number): Question {
  const wrong = (n: number) => ({
    segments: [`前半${n}`, `誤り箇所${n}`, `後半${n}`],
    correct: false,
    wrongIndex: 1,
    reasons: [
      { text: `理由${n}・正`, correct: true },
      { text: `理由${n}・誤A`, correct: false },
      { text: `理由${n}・誤B`, correct: false },
    ],
    explanation: `肢${n}の解説。`,
  });
  return {
    id: "t-exam",
    category: "宅建業法",
    topic: "テスト論点",
    law: "宅建業法1条",
    lesson: ["レッスン行"],
    ...(revision === undefined ? {} : { revision }),
    choices: [
      {
        segments: ["肢1の正しい記述"],
        correct: true,
        reasons: [
          { text: "根拠1・正", correct: true },
          { text: "根拠1・誤A", correct: false },
          { text: "根拠1・誤B", correct: false },
        ],
        explanation: "肢1の解説。",
      },
      wrong(2),
      wrong(3),
      wrong(4),
    ],
  };
}

/** 形式が単一選択になる出題日を探す(形式は問題IDと日付から決まるため) */
function dateKeyFor(q: Question, format: "single" | "count" | "combo"): string {
  for (let d = 1; d <= 28; d++) {
    const key = `2027-02-${String(d).padStart(2, "0")}`;
    if (chooseExamFormat(q, key) === format) return key;
  }
  throw new Error(`${format} になる日付が見つかりません`);
}

let saveQuestionAttempt: MockInstance<typeof storage.saveQuestionAttempt>;
let saveAttempt: MockInstance<typeof storage.saveAttempt>;

beforeEach(() => {
  saveQuestionAttempt = vi.spyOn(storage, "saveQuestionAttempt").mockResolvedValue();
  saveAttempt = vi.spyOn(storage, "saveAttempt").mockResolvedValue();
  vi.spyOn(storage, "getFavorites").mockResolvedValue([]);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function setup(question = makeQuestion()) {
  const onNextQuestion = vi.fn();
  const onToTop = vi.fn();
  const onToNormal = vi.fn();
  render(
    <ExamFlow
      question={question}
      dateKey={dateKeyFor(question, "single")}
      onTerm={() => {}}
      lessonOpen={false}
      onToggleLesson={() => {}}
      onNextQuestion={onNextQuestion}
      onToTop={onToTop}
      onToNormal={onToNormal}
    />,
  );
  return { onNextQuestion, onToTop, onToNormal, question };
}

/** ①で選択肢(単一選択は「1」〜「4」)を選んで決める */
function pickAndConfirm(label: string) {
  fireEvent.click(screen.getByRole("radio", { name: label }));
  fireEvent.click(screen.getByRole("button", { name: "この答えで決める" }));
}

/** ②aで、肢 label(「1」〜「4」)を◯/✕に判定する */
function judge(label: string, v: "◯ 正しい" | "✕ 誤り") {
  const group = screen.getByRole("group", { name: `肢${label}の判定` });
  fireEvent.click(within(group).getByRole("button", { name: v }));
}

const confirmJudgments = () =>
  fireEvent.click(screen.getByRole("button", { name: "判定を確定して、理由づけへ" }));

/** 正しい判定(肢1=◯、肢2〜4=✕)をして、②bへ進む */
function judgeAllCorrectly() {
  judge("1", "◯ 正しい");
  judge("2", "✕ 誤り");
  judge("3", "✕ 誤り");
  judge("4", "✕ 誤り");
  confirmJudgments();
}

/** ②bで、4肢を満点で解き切る(判定が正しい前提)。最後は「結果を見る」 */
function solveAllPerfectly() {
  // 肢1(○肢): 根拠を選ぶ
  fireEvent.click(screen.getByRole("button", { name: "根拠1・正" }));
  fireEvent.click(screen.getByRole("button", { name: "次の肢へ" }));
  for (const n of [2, 3, 4]) {
    fireEvent.click(screen.getByRole("button", { name: `誤り箇所${n}` }));
    fireEvent.click(screen.getByRole("button", { name: `理由${n}・正` }));
    fireEvent.click(screen.getByRole("button", { name: n === 4 ? "結果を見る" : "次の肢へ" }));
  }
}

describe("①本試験形式", () => {
  it("問い文と4肢、選択肢を出し、答えを選ぶまで「決める」を押せない", () => {
    setup();
    expect(
      screen.getByText("テスト論点に関する次の記述のうち、正しいものはどれか。"),
    ).toBeInTheDocument();
    expect(screen.getByText("肢1の正しい記述")).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(4);
    expect(screen.getByRole("button", { name: "この答えで決める" })).toBeDisabled();
    // ①では、記録も結果も出ない
    expect(saveQuestionAttempt).not.toHaveBeenCalled();
    expect(screen.queryByText(/本試験なら/)).not.toBeInTheDocument();
  });

  it("①の正誤を、選んだあとも見せない(②の判定が終わるまで)", () => {
    setup();
    pickAndConfirm("1"); // 正解の選択肢を選ぶ
    expect(screen.queryByText(/本試験なら/)).not.toBeInTheDocument();
    expect(screen.queryByText(/正解/)).not.toBeInTheDocument();
    expect(screen.queryByText(/不正解/)).not.toBeInTheDocument();
  });

  it("選んだ時点で、問題単位の記録を1件保存する(正解の選択)", () => {
    setup(makeQuestion(3));
    pickAndConfirm("1");
    expect(saveQuestionAttempt).toHaveBeenCalledTimes(1);
    const qa = saveQuestionAttempt.mock.calls[0][0];
    expect(qa).toMatchObject({
      questionId: "t-exam",
      format: "single",
      selectedIndex: 0,
      selectedLabel: "1",
      correct: true,
      questionRevision: 3,
    });
    expect(typeof qa.id).toBe("string");
    expect(qa.id).not.toBe("");
    expect(Number.isNaN(Date.parse(qa.answeredAt))).toBe(false);
    // 肢の記録は、まだ無い
    expect(saveAttempt).not.toHaveBeenCalled();
  });

  it("誤った選択は correct: false で保存する", () => {
    setup();
    pickAndConfirm("3");
    expect(saveQuestionAttempt.mock.calls[0][0]).toMatchObject({
      selectedIndex: 2,
      selectedLabel: "3",
      correct: false,
    });
  });
});

describe("②全肢決着: 判定を先に集める(正誤を見せない)", () => {
  it("4肢の判定が出そろうまで、確定できない", () => {
    setup();
    pickAndConfirm("1");
    const go = screen.getByRole("button", { name: "判定を確定して、理由づけへ" });
    expect(go).toBeDisabled();
    judge("1", "◯ 正しい");
    judge("2", "✕ 誤り");
    judge("3", "✕ 誤り");
    expect(go).toBeDisabled(); // 3肢だけでは確定できない
    judge("4", "✕ 誤り");
    expect(go).toBeEnabled();
  });

  it("判定の途中では、肢の正誤も、①の正誤も、解説も出ない", () => {
    setup();
    pickAndConfirm("1");
    judge("1", "◯ 正しい");
    judge("2", "◯ 正しい"); // 誤った判定でも、何も知らされない
    expect(screen.queryByText(/本試験なら/)).not.toBeInTheDocument();
    expect(screen.queryByText(/判定ミス/)).not.toBeInTheDocument();
    expect(screen.queryByText(/お見事/)).not.toBeInTheDocument();
    expect(screen.queryByText(/の解説/)).not.toBeInTheDocument();
    // 誤り箇所の選択(肢の文を区切ったボタン)も、まだ出ない
    expect(screen.queryByRole("button", { name: /^誤り箇所\d$/ })).not.toBeInTheDocument();
  });

  it("判定は、確定するまで押し直せる", () => {
    setup();
    pickAndConfirm("1");
    judge("1", "✕ 誤り");
    judge("1", "◯ 正しい");
    const group = screen.getByRole("group", { name: "肢1の判定" });
    expect(within(group).getByRole("button", { name: "◯ 正しい" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(within(group).getByRole("button", { name: "✕ 誤り" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("確定しても、肢ごとの段階が終わるまで①の正誤は出ない", () => {
    setup();
    pickAndConfirm("1");
    judgeAllCorrectly();
    // 肢1の根拠の選択から始まる。①の結果は出ない
    expect(screen.getByRole("button", { name: "根拠1・正" })).toBeInTheDocument();
    expect(screen.queryByText(/本試験なら/)).not.toBeInTheDocument();
  });

  it("①のあとで中断すると、問題単位の記録だけが残る(肢の記録はない)", () => {
    setup();
    pickAndConfirm("1");
    judge("1", "◯ 正しい");
    expect(saveQuestionAttempt).toHaveBeenCalledTimes(1);
    expect(saveAttempt).not.toHaveBeenCalled();
  });
});

describe("②b 肢ごとの全肢決着と記録", () => {
  it("肢を解き終えるたびに、共通IDつきの肢の記録を保存する(IDは問題単位の記録と同じ)", () => {
    setup(makeQuestion(2));
    pickAndConfirm("1");
    judgeAllCorrectly();
    solveAllPerfectly();

    expect(saveAttempt).toHaveBeenCalledTimes(4);
    const attempts = saveAttempt.mock.calls.map((c) => c[0]);
    const qaId = saveQuestionAttempt.mock.calls[0][0].id;
    expect(attempts.map((a) => a.choiceIndex)).toEqual([0, 1, 2, 3]);
    for (const a of attempts) {
      expect(a.questionAttemptId).toBe(qaId);
      expect(a.questionId).toBe("t-exam");
      expect(a.questionRevision).toBe(2);
    }
    // 満点の配点は通常の出題と同じ(○肢=2点 / ×肢=3点)
    expect(attempts.map((a) => [a.pts, a.max])).toEqual([
      [2, 2],
      [3, 3],
      [3, 3],
      [3, 3],
    ]);
  });

  it("判定を誤った肢は、0点で記録し、解説から始まる(1回だけ保存する)", () => {
    setup();
    pickAndConfirm("1");
    judge("1", "✕ 誤り"); // ○肢を誤判定
    judge("2", "✕ 誤り");
    judge("3", "✕ 誤り");
    judge("4", "✕ 誤り");
    confirmJudgments();
    // 肢1は判定ミス → 解説から始まる
    expect(screen.getByRole("button", { name: "次の肢へ" })).toBeInTheDocument();
    expect(saveAttempt).toHaveBeenCalledTimes(1);
    expect(saveAttempt.mock.calls[0][0]).toMatchObject({
      choiceIndex: 0,
      pts: 0,
      max: 2,
      questionAttemptId: saveQuestionAttempt.mock.calls[0][0].id,
    });
  });

  it("問題単位の記録の保存に失敗したら、案内を出す(解き続けられる)", async () => {
    saveQuestionAttempt.mockRejectedValue(new Error("QuotaExceededError"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    setup();
    pickAndConfirm("1");
    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "判定を確定して、理由づけへ" })).toBeInTheDocument();
  });
});

describe("③結果", () => {
  it("正解を選び、判定も正しい: 本試験なら正解・①と②は一致・全肢決着の得点", () => {
    setup();
    pickAndConfirm("1");
    judgeAllCorrectly();
    solveAllPerfectly();

    expect(screen.getByText("本試験なら、正解")).toBeInTheDocument();
    expect(screen.getByText(/一致しています/)).toBeInTheDocument();
    expect(screen.queryByText(/食い違っています/)).not.toBeInTheDocument();
    // 2 + 3 + 3 + 3 = 11 / 11点
    expect(screen.getByText(/全肢決着:/)).toHaveTextContent("全肢決着: 11 / 11点");
    expect(screen.getByText(/得点を付けません/)).toBeInTheDocument();
  });

  it("誤った選択肢を選んだが、判定は全部正しい: 本試験なら不正解・食い違いを示す", () => {
    setup();
    pickAndConfirm("3"); // 正解は「1」
    judgeAllCorrectly();
    solveAllPerfectly();

    expect(screen.getByText("本試験なら、不正解")).toBeInTheDocument();
    expect(screen.getByText(/あなたの答え:/)).toHaveTextContent("あなたの答え: 3／ 正解: 1");
    const note = screen.getByText(/食い違っています/).closest("p")!;
    // ②の判定からは「1」になる
    expect(note).toHaveTextContent("①では「3」を選びましたが、②の判定からは「1」になります");
  });

  it("②の判定が、どの選択肢にも当てはまらないときも、食い違いとして示す", () => {
    setup();
    pickAndConfirm("1");
    // 2肢を「正しい」と判定した(単一選択の問いでは、答えが決まらない)
    judge("1", "◯ 正しい");
    judge("2", "◯ 正しい");
    judge("3", "✕ 誤り");
    judge("4", "✕ 誤り");
    confirmJudgments();
    // 肢1: 根拠を選ぶ
    fireEvent.click(screen.getByRole("button", { name: "根拠1・正" }));
    fireEvent.click(screen.getByRole("button", { name: "次の肢へ" }));
    // 肢2(×肢を◯と誤判定 → 解説から)
    fireEvent.click(screen.getByRole("button", { name: "次の肢へ" }));
    for (const n of [3, 4]) {
      fireEvent.click(screen.getByRole("button", { name: `誤り箇所${n}` }));
      fireEvent.click(screen.getByRole("button", { name: `理由${n}・正` }));
      fireEvent.click(screen.getByRole("button", { name: n === 4 ? "結果を見る" : "次の肢へ" }));
    }
    expect(screen.getByText("本試験なら、正解")).toBeInTheDocument(); // ①は正解を選んだ
    expect(screen.getByText(/食い違っています/).closest("p")).toHaveTextContent(
      "どの選択肢にも当てはまりません",
    );
  });

  it("肢ごとの採点に、判定と正解、得点を出す", () => {
    setup();
    pickAndConfirm("1");
    judge("1", "✕ 誤り"); // 誤判定
    judge("2", "✕ 誤り");
    judge("3", "✕ 誤り");
    judge("4", "✕ 誤り");
    confirmJudgments();
    fireEvent.click(screen.getByRole("button", { name: "次の肢へ" })); // 肢1(判定ミス)
    for (const n of [2, 3, 4]) {
      fireEvent.click(screen.getByRole("button", { name: `誤り箇所${n}` }));
      fireEvent.click(screen.getByRole("button", { name: `理由${n}・正` }));
      fireEvent.click(screen.getByRole("button", { name: n === 4 ? "結果を見る" : "次の肢へ" }));
    }
    const rows = screen.getAllByRole("listitem").filter((li) => /判定/.test(li.textContent ?? ""));
    expect(rows).toHaveLength(4);
    expect(rows[0]).toHaveTextContent("判定 ✕");
    expect(rows[0]).toHaveTextContent("(正解は ◯)");
    expect(rows[0]).toHaveTextContent("0/2点");
    expect(rows[1]).toHaveTextContent("3/3点");
    expect(screen.getByText(/全肢決着:/)).toHaveTextContent("全肢決着: 9 / 11点");
  });

  it("「もう1問」「検地帳へ戻る」「通常の出題へ」を親に伝える", () => {
    const { onNextQuestion, onToTop, onToNormal } = setup();
    pickAndConfirm("1");
    judgeAllCorrectly();
    solveAllPerfectly();
    fireEvent.click(screen.getByRole("button", { name: "もう1問、本試験形式で解く" }));
    fireEvent.click(screen.getByRole("button", { name: "検地帳へ戻る" }));
    fireEvent.click(screen.getByRole("button", { name: "通常の出題へ(範囲を選ぶ)" }));
    expect(onNextQuestion).toHaveBeenCalledTimes(1);
    expect(onToTop).toHaveBeenCalledTimes(1);
    expect(onToNormal).toHaveBeenCalledTimes(1);
  });
});

describe("変換結果との対応", () => {
  it("画面が出す問い文と選択肢は、lib/exam-format の変換結果と一致する", () => {
    const q = makeQuestion();
    const date = dateKeyFor(q, "single");
    const exam = buildExamQuestion(q, date);
    setup(q);
    expect(screen.getByText(exam.stem)).toBeInTheDocument();
    for (const o of exam.options) {
      expect(screen.getByRole("radio", { name: o.label })).toBeInTheDocument();
    }
  });
});
