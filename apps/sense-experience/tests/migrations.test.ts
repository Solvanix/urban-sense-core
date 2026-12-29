import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const directory = new URL("../drizzle/migrations/", import.meta.url);
const files = readdirSync(directory).filter((file) => file.endsWith(".sql"));

describe("MySQL migrations", () => {
  it("keeps every identifier within MySQL's 64-character limit", () => {
    expect(files.length).toBeGreaterThan(0);
    const tooLong = files.flatMap((file) =>
      [...readFileSync(new URL(file, directory), "utf8").matchAll(/`([^`]+)`/g)]
        .map(([, name]) => name)
        .filter((name) => name.length > 64)
        .map((name) => `${file}: ${name}`));
    expect(tooLong).toEqual([]);
  });
});
