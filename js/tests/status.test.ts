import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import * as status from "../src/status";
import {
  SUCCESS,
  OMITTED_RESULT,
  WARNING,
  NO_DATA,
  INVALID_SYNTAX,
  GRAPH_TYPE_VIOLATION,
  INFORMATIONAL,
  DATABASE_UNAVAILABLE,
  TRANSACTION_TIMEOUT,
  isSuccess,
  isWarning,
  isNoData,
  isException,
  statusClass,
} from "../src/status";

describe("GQLSTATUS helpers", () => {
  it("success", () => {
    expect(isSuccess(SUCCESS)).toBe(true);
    expect(isException(SUCCESS)).toBe(false);
  });

  it("omitted", () => {
    expect(isSuccess(OMITTED_RESULT)).toBe(true);
  });

  it("warning", () => {
    expect(isWarning(WARNING)).toBe(true);
    expect(isSuccess(WARNING)).toBe(false);
    expect(isException(WARNING)).toBe(false);
  });

  it("no data", () => {
    expect(isNoData(NO_DATA)).toBe(true);
    expect(isSuccess(NO_DATA)).toBe(false);
  });

  it("exception", () => {
    expect(isException(INVALID_SYNTAX)).toBe(true);
    expect(isSuccess(INVALID_SYNTAX)).toBe(false);
  });

  it("graph type violation", () => {
    expect(isException(GRAPH_TYPE_VIOLATION)).toBe(true);
  });

  it("class extraction", () => {
    expect(statusClass("00000")).toBe("00");
    expect(statusClass("42001")).toBe("42");
    expect(statusClass("G2000")).toBe("G2");
  });

  it("informational and malformed codes are not exceptions", () => {
    expect(isException(INFORMATIONAL)).toBe(false);
    expect(isException("")).toBe(false);
    expect(isException("0")).toBe(false);
  });

  it("timeout and unavailable codes", () => {
    expect(DATABASE_UNAVAILABLE).toBe("08I01");
    expect(TRANSACTION_TIMEOUT).toBe("25I03");
    expect(isException(DATABASE_UNAVAILABLE)).toBe(true);
    expect(isException(TRANSACTION_TIMEOUT)).toBe(true);
  });

  it("has every code of the Rust crate, under the same names", () => {
    const rust = readFileSync(resolve(__dirname, "../../src/status.rs"), "utf8");
    const expected = Object.fromEntries(
      [...rust.matchAll(/pub const (\w+): &str = "(\w{5})";/g)].map((m) => [m[1], m[2]]),
    );
    const actual = Object.fromEntries(
      Object.entries(status).filter(([, value]) => typeof value === "string"),
    );
    expect(Object.keys(expected).length).toBeGreaterThan(100);
    expect(actual).toEqual(expected);
  });
});
