import { test, expect } from "@playwright/test";
import { STORAGE_KEY, waitDashboardReady } from "./helpers";

/**
 * 本試験形式の入口(#643)。
 * - ダッシュボードと範囲選択画面(/play)に「本試験形式で解く」がある
 * - 本試験形式の画面から、通常の出題(/play)へ戻れる
 * - 本試験形式で出す問題は、既存の優先度(弱点が先)で選ばれる
 */
const ENTRY = "本試験形式で解く";

test("ダッシュボードの入口から本試験形式に入り、通常の出題へ戻れる", async ({ page }) => {
  await page.goto("/");
  await waitDashboardReady(page);
  await page.getByRole("button", { name: ENTRY }).click();

  await expect(page).toHaveURL(/\/exam$/);
  await page.getByRole("button", { name: "開廷する" }).click();
  await expect(page.getByRole("radiogroup", { name: "答えを1つ選ぶ" })).toBeVisible();

  // 通常の出題(範囲選択)へ。解いた肢の成績は保存されているので、確認のうえ移る
  page.once("dialog", (d) => d.accept());
  await page.getByRole("button", { name: "通常の出題へ →" }).click();
  await expect(page).toHaveURL(/\/play$/);
  await expect(page.getByRole("button", { name: ENTRY })).toBeVisible();
});

test("範囲選択画面(/play)の入口から本試験形式に入れる", async ({ page }) => {
  await page.goto("/play");
  await page.getByRole("button", { name: ENTRY }).click();
  await expect(page).toHaveURL(/\/exam$/);
  await expect(page.getByRole("button", { name: "開廷する" })).toBeVisible();
});

test("中断の確認で「キャンセル」を選ぶと、本試験形式の画面に留まる", async ({ page }) => {
  await page.goto("/exam?q=q1");
  await expect(page.getByRole("radiogroup", { name: "答えを1つ選ぶ" })).toBeVisible();
  page.once("dialog", (d) => d.dismiss());
  await page.getByRole("button", { name: "通常の出題へ →" }).click();
  await expect(page).toHaveURL(/\/exam\?q=q1$/);
});

test("問題の指定がなければ、既存の優先度で選ぶ(弱点の問題が先)", async ({ page }) => {
  // q1 を指定して開き、問題の見出し(分野 — 論点(条文))を控える
  await page.goto("/exam?q=q1");
  const scene = page.getByText(/ — .+\(.+\)/).first();
  await expect(scene).toBeVisible();
  const heading = (await scene.innerText()).trim();

  // q1 の4肢すべてを、最新で失点した状態(=弱点)にして開く。ほかの問題は未着手
  const now = new Date().toISOString();
  await page.addInitScript(
    ([key, at]) => {
      const attempts = [0, 1, 2, 3].map((choiceIndex) => ({
        questionId: "q1",
        choiceIndex,
        pts: 0,
        max: 2,
        answeredAt: at,
        questionRevision: 1,
      }));
      localStorage.setItem(key, JSON.stringify(attempts));
    },
    [STORAGE_KEY, now],
  );
  await page.goto("/exam");
  await page.getByRole("button", { name: "開廷する" }).click();
  await expect(page.getByText(/ — .+\(.+\)/).first()).toHaveText(heading);
});
