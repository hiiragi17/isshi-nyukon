/**
 * 一肢入魂 — ストレージ抽象化
 *
 * 成績(Attempt)は「全件履歴」で保存する(既決事項)。
 * 弱点判定=最新結果 / SRS=最終挑戦日 / 成長グラフ=全履歴 の3用途を、
 * どれも同じ全件履歴から導出できるようにするため。
 *
 * アプリ側は `StorageAdapter` だけを見る。localStorage → Neon の移行は
 * このファイルの Adapter 差し替えのみで完了する(design-v1.md 3.2)。
 */
import type { Attempt, QuestionAttempt } from "@/types";
import { toggleFavorite, toggleFavoriteGroup } from "@/lib/favorites";
import { isQuestionAttempt } from "@/lib/question-attempt-guards";

/**
 * `replaceHistory` で、問題単位の記録が書けず、肢の記録を元に戻すのにも失敗したときの
 * 例外。肢の記録は控えの内容に置き換わったが、問題単位の記録は置き換わっていない
 * (中途半端な状態)。同じ控えをもう一度読み込めば、最後まで復元できる。
 * 元の失敗(容量超過など)は `cause` に持つ。
 */
export class PartialRestoreError extends Error {
  readonly cause: unknown;
  constructor(cause: unknown) {
    super(
      "成績は控えの内容に置き換わりましたが、本試験形式の記録は置き換わっていません。同じ控えをもう一度読み込むと、最後まで復元できます。",
    );
    this.name = "PartialRestoreError";
    this.cause = cause;
  }
}

/**
 * 成績ストア。実装は localStorage(v1)/ Neon(v3)で差し替える。
 * メソッドは Promise を返す(Neon など非同期実装に備える)。
 * 書き込み系のメソッドは、保存できなかったときに reject する(握りつぶさない)。
 * 呼び出し側はそれを捕まえて利用者に伝える(#473)。
 */
export interface StorageAdapter {
  /**
   * 保存済みの Attempt を全件、記録順(古い→新しい)で返す。
   * 問題の版番号が合わない記録も含めて返す(Adapter は絞らない)。集計に使う側は
   * `lib/attempts.ts` の `loadAttempts` / `currentAttempts` を通す(#592)。
   */
  getAttempts(): Promise<Attempt[]>;
  /** Attempt を1件、履歴の末尾に追記する(既存は上書きしない) */
  saveAttempt(a: Attempt): Promise<void>;
  /**
   * 全件履歴を丸ごと置き換える(控えからの復元で使う)。
   * 追記の saveAttempt と対になる一括書き込みで、Neon など将来の実装でも
   * 「保存経路は Adapter だけ」の原則を保つために置く。
   */
  replaceAttempts(attempts: Attempt[]): Promise<void>;
  /**
   * 本試験形式の問題単位の記録(`QuestionAttempt`)を全件、記録順で返す。
   * 肢の `Attempt` と同じく、版番号が合わない記録も含めて返す(絞るのは
   * `lib/attempts.ts` の `loadQuestionAttempts` / `currentQuestionAttempts`)。
   */
  getQuestionAttempts(): Promise<QuestionAttempt[]>;
  /** 問題単位の記録を1件、末尾に追記する(既存は上書きしない) */
  saveQuestionAttempt(qa: QuestionAttempt): Promise<void>;
  /**
   * 肢の記録と問題単位の記録を、**まとめて**丸ごと置き換える(控えからの復元で使う)。
   * 片方だけが書き換わった状態を残さない: 後から書く側が失敗したら、先に書いた側を
   * 元に戻したうえで reject する。
   * `questionAttempts` が null のときは、問題単位の記録に触れない(控えに含まれない
   * 旧形式の控えの復元。お気に入りと同じ扱い)。
   */
  replaceHistory(
    attempts: Attempt[],
    questionAttempts: QuestionAttempt[] | null,
  ): Promise<void>;
  /** お気に入り登録した肢(itemKey)を全件返す */
  getFavorites(): Promise<string[]>;
  /** お気に入り(itemKey の集合)を丸ごと置き換える */
  saveFavorites(itemKeys: string[]): Promise<void>;
  /**
   * 指定した itemKey のお気に入りを反転させ、更新後の一覧を返す。
   * 読み込み・反転・保存を1呼び出しにまとめることで、呼び出し側が古い
   * キャッシュから computed した一覧を保存してしまう事故(CodeRabbit指摘・PR #255)
   * を Adapter 側で防ぐ。
   */
  toggleFavorite(itemKey: string): Promise<string[]>;
  /**
   * 指定した itemKey 群(論点1件ぶんの全肢)をまとめて反転させ、更新後の
   * 一覧を返す。全て登録済みなら全解除、そうでなければ未登録分を追加する
   * (ダッシュボード・判決画面の「論点まるごとお気に入り」用。個々の肢を
   * 選びたいときは toggleFavorite を使う)。
   */
  toggleFavorites(itemKeys: string[]): Promise<string[]>;
}

/**
 * localStorage 上の保存キー。バージョンを含めてスキーマ変更に備える。
 * v2 で `Attempt` に回答時の問題の版番号(`questionRevision`)を足し、成績を
 * リセットした(#592)。v1 の記録は版番号を持たず、どの版の問題への回答かを
 * 判別できないため、引き継がずに空から始める。旧キーのデータは消さずに残すが、
 * 読まない。
 */
export const STORAGE_KEY = "isshi-nyukon:attempts:v2";
/**
 * お気に入り(itemKey)の保存キー。成績履歴とは別キーで独立に持つ。
 * v1 は論点(topicId)単位で保存していたが、肢単位に細分化したため v2 で
 * キーを切り替える(古い v1 の値は topicId 形式で itemKey とは意味が異なるため、
 * 引き継がずに空から始める)。
 */
const FAVORITES_STORAGE_KEY = "isshi-nyukon:favorites:v2";
/**
 * 本試験形式の問題単位の記録(`QuestionAttempt`)の保存キー。肢の成績とは別キーで
 * 持つ(新設なので v1。肢の成績のキーは変えない=今の成績は消えない)。
 */
export const QUESTION_ATTEMPTS_STORAGE_KEY =
  "isshi-nyukon:question-attempts:v1";

/**
 * 肢(item)を一意に指す文字列キー。
 * プロトタイプの history キー `${qi}-${ci}` と同じ粒度(問題×肢)。
 */
export function itemKey(questionId: string, choiceIndex: number): string {
  return `${questionId}-${choiceIndex}`;
}

/** 数字だけからなる文字列(非負整数の正準表記)。空文字・空白・符号・小数点は含まない */
const DIGITS_ONLY = /^\d+$/;

/**
 * itemKey を questionId と choiceIndex に分解する(itemKey の逆演算)。
 * questionId 自体にハイフンを含みうるため、最後のハイフンで区切る。
 * 形式が壊れている場合は null(ハイフンが無い / 末尾が数字だけの文字列でない /
 * 数字だけの文字列でも Number.MAX_SAFE_INTEGER を超えるなど安全な整数でない)。
 * 末尾が空文字や空白だと `Number("")` / `Number(" ")` が 0 を返してしまうため、
 * Number() に渡す前に数字だけの文字列であることを確認する。また DIGITS_ONLY は
 * 桁数を制限しないため、桁数が多すぎて丸められたり Infinity になったりする値は
 * Number.isSafeInteger で弾く。
 */
export function parseItemKey(
  key: string,
): { questionId: string; choiceIndex: number } | null {
  const cut = key.lastIndexOf("-");
  if (cut < 0) return null;
  const questionId = key.slice(0, cut);
  const suffix = key.slice(cut + 1);
  if (!questionId || !DIGITS_ONLY.test(suffix)) return null;
  const choiceIndex = Number(suffix);
  if (!Number.isSafeInteger(choiceIndex)) return null;
  return { questionId, choiceIndex };
}

/**
 * 全件履歴から「肢ごとの最新結果」を導出する。
 * キーは itemKey(questionId, choiceIndex)、値はその肢の最も新しい Attempt。
 * プロトタイプの `history`("qi-ci" -> 最新結果)に相当する。
 */
export function latestByItem(attempts: Attempt[]): Map<string, Attempt> {
  const latest = new Map<string, Attempt>();
  for (const a of attempts) {
    const key = itemKey(a.questionId, a.choiceIndex);
    const prev = latest.get(key);
    // answeredAt が新しい方を採用。同時刻なら後勝ち(記録順で新しい方)
    if (!prev || a.answeredAt >= prev.answeredAt) {
      latest.set(key, a);
    }
  }
  return latest;
}

/**
 * localStorage 実装(v1)。
 * SSR(window 不在)では読み書きを no-op にして例外を出さない。
 * 破損した JSON は空履歴として扱い、以降の保存で復旧させる。
 */
export class LocalStorageAdapter implements StorageAdapter {
  private readonly key: string;
  private readonly favoritesKey: string;
  private readonly questionAttemptsKey: string;

  constructor(
    key: string = STORAGE_KEY,
    favoritesKey: string = FAVORITES_STORAGE_KEY,
    questionAttemptsKey: string = QUESTION_ATTEMPTS_STORAGE_KEY,
  ) {
    this.key = key;
    this.favoritesKey = favoritesKey;
    this.questionAttemptsKey = questionAttemptsKey;
  }

  /** localStorage が使える環境か(SSR / 無効化ブラウザを弾く) */
  private available(): boolean {
    return typeof window !== "undefined" && !!window.localStorage;
  }

  private read(): Attempt[] {
    if (!this.available()) return [];
    const raw = window.localStorage.getItem(this.key);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as Attempt[]) : [];
    } catch {
      return [];
    }
  }

  /**
   * localStorage へ実際に書き込む。書けない環境・容量超過等では例外を投げる。
   * 追記・復元・お気に入りのどの経路でも失敗を握りつぶさず呼び出し側へ伝え、
   * 「保存できていないのに保存できたように見える」状態を作らない(#473)。
   */
  private persist(attempts: Attempt[]): void {
    if (!this.available()) {
      throw new Error("localStorage が利用できないため保存できません");
    }
    window.localStorage.setItem(this.key, JSON.stringify(attempts));
  }

  async getAttempts(): Promise<Attempt[]> {
    return this.read();
  }

  async saveAttempt(a: Attempt): Promise<void> {
    // SSR(window 不在)では呼ばれない想定だが、念のため no-op にする。
    // ブラウザで localStorage だけが使えない場合は no-op にせず、persist() の
    // 例外で失敗を伝える(成功扱いにすると保存失敗の案内が出ない)
    if (typeof window === "undefined") return;
    const attempts = this.read();
    attempts.push(a);
    // 容量超過・プライベートブラウジング等で setItem が投げた例外は reject として
    // 伝える(呼び出し側が「この端末に保存できませんでした」を表示する・#473)
    this.persist(attempts);
  }

  async replaceAttempts(attempts: Attempt[]): Promise<void> {
    // 追記ではなく丸ごと差し替え(控えからの復元)。渡された配列を複製して
    // 外部からの後続変更が保存内容に波及しないようにする。
    // persist() の例外はそのまま伝播させる(BackupPanel が失敗を表示する)。
    this.persist([...attempts]);
  }

  private readQuestionAttempts(): QuestionAttempt[] {
    if (!this.available()) return [];
    const raw = window.localStorage.getItem(this.questionAttemptsKey);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      // 壊れた要素(null・型の違うもの)があっても、集計側(`currentQuestionAttempts` など)
      // が例外を投げないよう、形式が正しい記録だけを、元の順序のまま返す。
      // 控えの復元の検証(`lib/backup.ts`。不正があれば全体を断る)とは別で、こちらは
      // 壊れた保存データから、読める記録を守るためのもの
      return Array.isArray(parsed) ? parsed.filter(isQuestionAttempt) : [];
    } catch {
      return [];
    }
  }

  /** 問題単位の記録の書き込み。書けない環境・容量超過では例外を投げる(握りつぶさない) */
  private persistQuestionAttempts(list: QuestionAttempt[]): void {
    if (!this.available()) {
      throw new Error("localStorage が利用できないため保存できません");
    }
    window.localStorage.setItem(this.questionAttemptsKey, JSON.stringify(list));
  }

  async getQuestionAttempts(): Promise<QuestionAttempt[]> {
    return this.readQuestionAttempts();
  }

  async saveQuestionAttempt(qa: QuestionAttempt): Promise<void> {
    if (typeof window === "undefined") return;
    const list = this.readQuestionAttempts();
    list.push(qa);
    this.persistQuestionAttempts(list);
  }

  async replaceHistory(
    attempts: Attempt[],
    questionAttempts: QuestionAttempt[] | null,
  ): Promise<void> {
    // 先に、元に戻すための今の値を控える(読み取りは例外を投げない)
    const prevAttempts = this.read();
    this.persist([...attempts]);
    if (questionAttempts === null) return;
    try {
      this.persistQuestionAttempts([...questionAttempts]);
    } catch (e) {
      // 問題単位の記録が書けなかったら、先に書いた肢の記録を戻す
      try {
        this.persist(prevAttempts);
      } catch {
        // 戻すのも失敗した。肢の記録は置き換わったまま、問題単位の記録は元のまま、
        // という中途半端な状態になる。元の失敗を隠さず、どこまで書けたかを伝える
        throw new PartialRestoreError(e);
      }
      throw e;
    }
  }

  private readFavorites(): string[] {
    // available() の判定自体・getItem の呼び出しも、ストレージが無効化された
    // 環境では例外を投げうる(CodeRabbit指摘・PR #255)。フォールバックが効くよう
    // try の外に出さない。
    try {
      if (!this.available()) return [];
      const raw = window.localStorage.getItem(this.favoritesKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((v): v is string => typeof v === "string")
        : [];
    } catch {
      return [];
    }
  }

  private writeFavorites(itemKeys: string[]): void {
    // SSR(window 不在)だけは no-op。ブラウザで localStorage が使えないときは
    // 成功扱いにせず失敗を伝える(saveAttempt と同じ方針)
    if (typeof window === "undefined") return;
    if (!this.available()) {
      throw new Error("localStorage が利用できないため保存できません");
    }
    // 容量超過・ストレージ無効化等で setItem が投げた例外は握りつぶさず伝える。
    // 握りつぶすと、星は塗られたのに保存されていない状態になる(#473)
    window.localStorage.setItem(this.favoritesKey, JSON.stringify(itemKeys));
  }

  async getFavorites(): Promise<string[]> {
    return this.readFavorites();
  }

  async saveFavorites(itemKeys: string[]): Promise<void> {
    // 重複を除いて保存する(呼び出し側は Set 相当として扱う)
    this.writeFavorites([...new Set(itemKeys)]);
  }

  async toggleFavorite(itemKey: string): Promise<string[]> {
    // 読み込み・反転・保存の間に await を挟まないことで、同一タブ内の
    // 連続トグルに対しては最新の永続化済み値からの反転を保証する
    // (別タブとの競合まではローカルストレージの性質上解消できない)。
    const next = toggleFavorite(this.readFavorites(), itemKey);
    this.writeFavorites(next);
    return next;
  }

  async toggleFavorites(itemKeys: string[]): Promise<string[]> {
    // toggleFavorite と同じく、読み込み・反転・保存の間に await を挟まない。
    const next = toggleFavoriteGroup(this.readFavorites(), itemKeys);
    this.writeFavorites(next);
    return next;
  }
}

/**
 * アプリ全体で共有する既定アダプタ。
 * アプリ側はこの `storage` 経由でのみ成績にアクセスする(localStorage 直呼び禁止)。
 */
export const storage: StorageAdapter = new LocalStorageAdapter();
