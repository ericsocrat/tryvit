import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

type LockEntry = {
  readonly version?: string;
  readonly optionalDependencies?: Readonly<Record<string, string>>;
};

const { packages } = JSON.parse(
  readFileSync(join(process.cwd(), "package-lock.json"), "utf8"),
) as { readonly packages: Readonly<Record<string, LockEntry>> };

/**
 * Lowest accepted release for each major line that may appear in the lockfile.
 * Every installed copy is checked, including nested ones. An unlisted major
 * fails so that it is reviewed before being added here.
 */
const SECURITY_FLOORS: Readonly<Record<string, readonly string[]>> = {
  "@sentry/nextjs": ["10.75.2"],
  "@vitest/mocker": ["4.1.12"],
  "basic-ftp": ["6.2.4"],
  "brace-expansion": ["1.1.21", "5.0.12"],
  compression: ["1.8.2"],
  "cross-spawn": ["7.1.1"],
  "fast-uri": ["3.1.9"],
  minimatch: ["3.1.5", "11.0.8"],
  next: ["16.5.2"],
  "postcss-selector-parser": ["6.1.6"],
  "proxy-addr": ["2.0.8"],
  qs: ["6.16.1"],
  semver: ["5.7.3", "6.3.2", "7.8.6"],
  sharp: ["0.35.5"],
  "source-map-js": ["1.2.2"],
  undici: ["7.30.1"],
  vite: ["8.1.7"],
  ws: ["7.5.14", "8.23.0"],
  zod: ["4.6.6"],
};

function parts(version: string): readonly [number, number, number] {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  if (!match) throw new Error(`Expected an exact stable version, received ${version}`);
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function meetsFloor(version: string, floors: readonly string[]): boolean {
  const [major, minor, patch] = parts(version);
  return floors.map(parts).some(
    ([floorMajor, floorMinor, floorPatch]) =>
      major === floorMajor &&
      (minor > floorMinor || (minor === floorMinor && patch >= floorPatch)),
  );
}

function installedCopies(name: string): readonly (readonly [string, string])[] {
  return Object.entries(packages)
    .filter(([path]) => path === `node_modules/${name}` || path.endsWith(`/node_modules/${name}`))
    .map(([path, entry]) => [path, entry.version ?? ""] as const);
}

describe("dependency security floors", () => {
  it.each(Object.entries(SECURITY_FLOORS))(
    "keeps every installed copy of %s at or above its patched release",
    (name, floors) => {
      const copies = installedCopies(name);

      expect(copies.length).toBeGreaterThan(0);
      expect(copies.filter(([, version]) => !meetsFloor(version, floors))).toEqual([]);
    },
  );

  it("rejects older releases and unreviewed major lines", () => {
    expect(meetsFloor("5.0.12", ["1.1.21", "5.0.12"])).toBe(true);
    expect(meetsFloor("5.1.0", ["1.1.21", "5.0.12"])).toBe(true);
    expect(meetsFloor("5.0.11", ["1.1.21", "5.0.12"])).toBe(false);
    expect(meetsFloor("4.9.9", ["1.1.21", "5.0.12"])).toBe(false);
  });

  it("keeps every optional WASM package that an installed package declares", () => {
    const declared = Object.values(packages).flatMap((entry) =>
      Object.keys(entry.optionalDependencies ?? {}).filter((name) => name.includes("wasm")),
    );

    expect(declared).toContain("@rolldown/binding-wasm32-wasi");
    expect(declared.filter((name) => installedCopies(name).length === 0)).toEqual([]);
  });
});
