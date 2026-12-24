import assert from "node:assert/strict";
import { test } from "node:test";
import { blockers, FACT_NAMES, FACTS, reportOf, START, verdictOf } from "./verdict.ts";

const fine = { question: "none", tests: "pass", pr: "merged", scratch: "none" };

test("closable only when nothing blocks and the pull request is merged", () => {
  assert.equal(verdictOf(fine), "closable");
  assert.equal(verdictOf({ ...fine, scratch: "left" }), "closable");
});

test("a pull request in review does not block, but the session is not closable", () => {
  assert.equal(verdictOf({ ...fine, pr: "review" }), "done");
});

test("a question, failing tests and a draft each block, and are counted", () => {
  for (const change of [{ question: "open" }, { tests: "fail" }, { pr: "draft" }]) assert.equal(verdictOf({ ...fine, ...change }), "blocked");
  assert.equal(blockers({ question: "open", tests: "fail", pr: "draft", scratch: "left" }).length, 3);
  assert.equal(reportOf({ question: "open", tests: "fail", pr: "draft", scratch: "left" }).banner, "3");
});

test("nothing is cleaned up while something blocks", () => {
  const report = reportOf(START);
  assert.equal(report.scratch, "kept");
  assert.deepEqual([report.stopped, report.banner], ["2", "1"], "the file left behind fails, but does not block");
  assert.deepEqual([report.files, report.merge, report.branch], ["", "", ""]);
  assert.equal(reportOf({ ...START, pr: "merged" }).files, "left");
});

test("every state has a wording for each line of the report, in both languages", async () => {
  const { HOME } = await import("./text.ts");
  const states = FACT_NAMES.reduce((kept, fact) => kept.flatMap((state) => FACTS[fact].map((value) => ({ ...state, [fact]: value }))), [{}]);
  assert.equal(states.length, 24);
  for (const lang of ["en", "it"]) {
    for (const state of states) {
      for (const [line, key] of Object.entries(reportOf(state))) {
        if (line === "verdict" || key === "") continue;
        assert.ok(HOME[lang].verdict.lines[line][key], `${lang}: ${line} has no wording for ${key}`);
      }
    }
  }
});
