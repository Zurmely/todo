import { describe, expect, it } from "vitest";

import { categoryHintFromMime, matchesAccept, sniffMime } from "@/lib/client/file";

describe("sniffMime", () => {
  it("detects png", () => {
    expect(sniffMime(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe(
      "image/png",
    );
  });

  it("detects jpeg", () => {
    expect(sniffMime(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).toBe("image/jpeg");
  });

  it("detects pdf", () => {
    const bytes = Uint8Array.from("%PDF-1.7".split("").map((char) => char.charCodeAt(0)));
    expect(sniffMime(bytes)).toBe("application/pdf");
  });

  it("rejects empty input", () => {
    expect(sniffMime(new Uint8Array())).toBeUndefined();
  });
});

describe("matchesAccept", () => {
  const file = new File(["x"], "foto.png", { type: "image/png" });

  it("allows matching mime", () => {
    expect(matchesAccept(file, "image/*", "image/png")).toBe(true);
  });

  it("rejects other mime", () => {
    expect(matchesAccept(file, "application/pdf", "image/png")).toBe(false);
  });
});

describe("categoryHintFromMime", () => {
  it("routes images and pdfs", () => {
    expect(categoryHintFromMime("image/webp")).toBe("/imagens");
    expect(categoryHintFromMime("application/pdf")).toBe("/pdf");
    expect(categoryHintFromMime("text/plain")).toBe("/arquivos");
  });
});
