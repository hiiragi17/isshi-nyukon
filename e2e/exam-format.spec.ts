import { test, expect, type Page } from "@playwright/test";
import { STORAGE_KEY } from "./helpers";

/**
 * 本試験形式の画面(①本試験形式 → ②全肢決着 → ③結果)。#642
 * - ①の正誤は、②の全肢の判定が終わる前に分からない
 * - ①を選んだ時点で問題単位の記録を、②の肢を解き終えるたびに共通IDつきの肢の記録を保存する
 * 対象は先頭の問題(q1)。形式(単一選択・組合せ・個数)は出題日から決まるので、選択肢は先頭を選ぶ。
 */
const QUESTION_ATTEMPTS_KEY = "isshi-nyukon:question-attempts:v1";

/** ②b: 肢ごとに解き切る(判定ミスの肢は解説へ直行し、正しい判定の肢は箇所・理由へ進む) */
async function solveLimbs(page: Page) {
  for (let n = 0; n < 4; n++) {
    const next = page.getByRole("button", { name: /^(次の肢へ|結果を見る)$/ });
    const seg = page.locator("button.seg-btn").first();
    const reason = page.locator("button.opt-btn").first();
    await expect(next.or(seg).or(reason)).toBeVisible();
    if (await seg.isVisible()) {
      await seg.click();
      await reason.click();
    } else if (await reason.isVisible()) {
      await reason.click();
    }
    await next.click();
  }
}

test("本試験形式: ①を選び、②で4肢の判定が終わるまで正誤が出ず、③で結果と記録が残る", async ({
  page,
}) => {
  await page.goto("/exam?q=q1");

  // ①: 問い文・4肢・選択肢。答えを選ぶまで決められない
  const options = page.getByRole("radiogroup", { name: "答えを1つ選ぶ" }).getByRole("radio");
  await expect(options.first()).toBeVisible();
  const decide = page.getByRole("button", { name: "この答えで決める" });
  await expect(decide).toBeDisabled();
  await options.first().click();
  await decide.click();

  // ②a: 4肢の判定。出そろうまで確定できず、正誤・結果は出ない
  const judgeGroups = page.getByRole("group", { name: /^肢.+の判定$/ });
  await expect(judgeGroups).toHaveCount(4);
  const proceed = page.getByRole("button", { name: "判定を確定して、理由づけへ" });
  await expect(proceed).toBeDisabled();
  for (let i = 0; i < 3; i++) {
    await judgeGroups.nth(i).getByRole("button", { name: "◯ 正しい" }).click();
  }
  await expect(proceed).toBeDisabled();
  await judgeGroups.nth(3).getByRole("button", { name: "◯ 正しい" }).click();
  await expect(proceed).toBeEnabled();
  await expect(page.getByText(/本試験なら/)).toHaveCount(0);

  // ①のあと、問題単位の記録は保存済み(肢の記録はまだ無い)
  const afterPick = await page.evaluate(
    ([qa, at]) => ({
      qa: JSON.parse(localStorage.getItem(qa) ?? "[]"),
      attempts: JSON.parse(localStorage.getItem(at) ?? "[]"),
    }),
    [QUESTION_ATTEMPTS_KEY, STORAGE_KEY],
  );
  expect(afterPick.qa).toHaveLength(1);
  expect(afterPick.attempts).toHaveLength(0);

  await proceed.click();

  await solveLimbs(page);

  // ③: 結果
  await expect(page.getByText(/本試験なら、(不)?正解/)).toBeVisible();
  await expect(page.getByText(/全肢決着:/)).toBeVisible();

  // 記録: 問題単位の記録1件と、同じ共通IDを持つ肢の記録4件
  const saved = await page.evaluate(
    ([qa, at]) => ({
      qa: JSON.parse(localStorage.getItem(qa) ?? "[]"),
      attempts: JSON.parse(localStorage.getItem(at) ?? "[]"),
    }),
    [QUESTION_ATTEMPTS_KEY, STORAGE_KEY],
  );
  expect(saved.qa).toHaveLength(1);
  expect(saved.attempts).toHaveLength(4);
  for (const a of saved.attempts) {
    expect(a.questionAttemptId).toBe(saved.qa[0].id);
    expect(a.questionId).toBe(saved.qa[0].questionId);
    expect(a.questionRevision).toBe(saved.qa[0].questionRevision);
  }
  expect(saved.attempts.map((a: { choiceIndex: number }) => a.choiceIndex).sort()).toEqual([0, 1, 2, 3]);
});

test("本試験形式: 3問のセッションを解き、まとめの結果が出る", async ({ page }) => {
  await page.goto("/exam");
  await page.getByRole("button", { name: "3問", exact: true }).click();
  await page.getByRole("button", { name: "開廷する" }).click();

  for (let n = 1; n <= 3; n++) {
    await expect(page.getByText(`第${n}問 / 全3問`)).toBeVisible();
    await page.getByRole("radio").first().click();
    await page.getByRole("button", { name: "この答えで決める" }).click();
    const groups = page.getByRole("group", { name: /^肢.+の判定$/ });
    await expect(groups).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await groups.nth(i).getByRole("button", { name: "◯ 正しい" }).click();
    }
    await page.getByRole("button", { name: "判定を確定して、理由づけへ" }).click();
    await solveLimbs(page);
    await page
      .getByRole("button", { name: n < 3 ? "次の問題へ" : "まとめの結果を見る" })
      .click();
  }

  await expect(page.getByRole("heading", { name: "まとめの結果" })).toBeVisible();
  // 画面の切り替えで、フォーカスが切り替えた先へ移る
  await expect(page.getByTestId("exam-content")).toBeFocused();
  await expect(page.getByText(/3問中\d問/)).toBeVisible();
});
