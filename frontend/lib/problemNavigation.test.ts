import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getAdjacentProblemId } from "./problemNavigation";

const problems = [{ id: "one" }, { id: "two" }, { id: "three" }];

describe("getAdjacentProblemId", () => {
  it("moves to the previous or next problem without wrapping", () => {
    assert.equal(getAdjacentProblemId(problems, "two", -1), "one");
    assert.equal(getAdjacentProblemId(problems, "two", 1), "three");
    assert.equal(getAdjacentProblemId(problems, "one", -1), null);
    assert.equal(getAdjacentProblemId(problems, "three", 1), null);
  });

  it("returns null when the current problem is not in the list", () => {
    assert.equal(getAdjacentProblemId(problems, null, 1), null);
    assert.equal(getAdjacentProblemId(problems, "missing", -1), null);
  });
});
