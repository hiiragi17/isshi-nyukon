import { describe, expect, it } from "vitest";
import { searchReadings } from "./readingSearch";
import type { Reading } from "@/types";

const reading = (topicId: string, title: string, law: string, body: string): Reading => ({
  topicId,
  category: "宅建業法",
  title,
  law,
  sections: [{ heading: "本文", body: [body] }],
});

const list = [
  reading("a", "手付金の保全", "宅建業法41条", "未完成物件では代金の5%を超えると保全が必要。"),
  reading("b", "重要事項の説明", "宅建業法35条", "手付金の保全措置の概要も説明する。"),
  reading("c", "登記", "不動産登記法", "135条の話。"),
];
const ids = (q: string) => searchReadings(list, q).map((h) => h.reading.topicId);

describe("searchReadings", () => {
  it("空の検索語では何も返さない", () => {
    expect(ids("  ")).toEqual([]);
  });
  it("論点名で当たるものを、本文だけで当たるものより前に並べる", () => {
    expect(ids("手付金")).toEqual(["a", "b"]);
  });
  it("空白で区切った語はすべて含むものだけを返す", () => {
    expect(ids("手付金　説明")).toEqual(["b"]);
  });
  it("全角の数字でも見つかる", () => {
    expect(ids("４１条")).toEqual(["a"]);
  });
  it("「35条」は「135条」に当てない", () => {
    expect(ids("35条")).toEqual(["b"]);
  });
  it("本文で当たった箇所を抜き出す", () => {
    expect(searchReadings(list, "未完成")[0].snippet).toContain("未完成物件");
  });
  it("条文の引用に付いた表の中も探す", () => {
    const r = reading("d", "開発許可", "都市計画法29条", "本文。");
    r.sections[0].quote = {
      cite: "施行令19条",
      lines: [
        { text: "次の表のとおり。", tableAfter: { headers: ["区域"], rows: [["三千平方メートル"]] } },
      ],
    };
    expect(searchReadings([r], "三千平方メートル")).toHaveLength(1);
  });
});
