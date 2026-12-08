import { describe, expect, it } from "vitest";

import { parseCsv, stringifyCsv } from "@/lib/dados/csv";

describe("csv", () => {
  it("parses quoted fields", () => {
    const table = parseCsv('a,b\n"hello, world",2');
    expect(table.headers).toEqual(["a", "b"]);
    expect(table.rows[0]).toEqual(["hello, world", "2"]);
  });

  it("round-trips simple table", () => {
    const table = parseCsv("x,y\n1,2\n3,4");
    const out = stringifyCsv(table);
    expect(parseCsv(out).rows).toEqual(table.rows);
  });
});