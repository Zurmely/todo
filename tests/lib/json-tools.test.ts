import { describe, expect, it } from "vitest";

import {
  flattenObject,
  formatJson,
  jsonDiff,
  validateJson,
} from "@/lib/dados/json";

describe("json tools", () => {
  it("formats minified json", () => {
    expect(formatJson('{"a":1}')).toBe('{\n  "a": 1\n}');
  });

  it("validates invalid json", () => {
    expect(validateJson("{")).toEqual({ valid: false, message: expect.any(String) });
  });

  it("flattens nested object", () => {
    expect(flattenObject({ a: { b: 1 } })).toEqual({ "a.b": 1 });
  });

  it("diffs primitives", () => {
    expect(jsonDiff(1, 2)).toEqual(['/: 1 ≠ 2']);
  });
});