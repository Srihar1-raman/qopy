import assert from "node:assert/strict";
import test from "node:test";
import {readArea} from "../src/components/postcardText.ts";

test("dragging backwards across two lines preserves reading order", () => {
  assert.equal(readArea({x:812, y:265}, {x:605, y:190}), "at the jetty\nfishing nets.");
});

test("a tap selects just its line and an empty selection returns no text", () => {
  const tap = {x:680, y:318};
  assert.equal(readArea(tap, tap), "at six this evening.");
  assert.equal(readArea({x:34,y:50}, {x:410,y:400}), "");
  assert.equal(readArea({x:503,y:170}, {x:721,y:185}), "");
});

test("dragging across the entire postcard preserves all five lines", () => {
  assert.equal(readArea({x:0,y:0}, {x:950,y:475}),
    "Fort Kochi\nMeet me at the jetty\nnear the fishing nets.\nThe last ferry leaves\nat six this evening.");
});
