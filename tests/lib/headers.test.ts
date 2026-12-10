import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const headersPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../public/_headers",
);

function cspDirective(name: string): string {
  const headers = readFileSync(headersPath, "utf8");
  const line = headers
    .split("\n")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith("Content-Security-Policy:"));
  expect(line, "public/_headers must set Content-Security-Policy").toBeDefined();
  const policy = line!.slice("Content-Security-Policy:".length).trim();
  const directive = policy
    .split(";")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(`${name} `));
  expect(directive, `CSP must include ${name}`).toBeDefined();
  return directive!;
}

describe("Cloudflare Pages CSP", () => {
  it("allows Astro's inline island hydrators", () => {
    expect(cspDirective("script-src")).toMatch(/'unsafe-inline'/);
  });

  it("allows pdf.js WebAssembly", () => {
    expect(cspDirective("script-src")).toMatch(/'wasm-unsafe-eval'/);
  });

  it("allows the Cloudflare Web Analytics beacon", () => {
    expect(cspDirective("script-src")).toMatch(
      /https:\/\/static\.cloudflareinsights\.com/,
    );
    expect(cspDirective("connect-src")).toMatch(
      /https:\/\/cloudflareinsights\.com/,
    );
  });
});
