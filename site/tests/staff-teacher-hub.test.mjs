// Verifies every Staff (admin), Teacher and Shared route in the Digital Hub maps to a real screen.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { hubRoutes } from "../src/hub/routes.js";

const hubApp = readFileSync(new URL("../src/hub/HubApp.jsx", import.meta.url), "utf8");

describe("Staff & Teacher Digital Hub coverage", () => {
  test("every admin, teacher and shared hub route has a real wired screen", () => {
    const staffAndTeacher = hubRoutes.filter((r) => ["admin", "teacher", "shared"].includes(r.hub));
    const missing = staffAndTeacher.filter((r) => !r.screen);
    assert.deepEqual(missing.map((r) => r.path), [], "No staff, teacher or shared route should render a placeholder");
    for (const route of staffAndTeacher) {
      assert.ok(hubApp.includes(`${route.screen}:`), `Screen ${route.screen} (${route.path}) must be registered in HubApp SCREENS`);
    }
  });

  test("teacher Human Values, Parents & Meetings, Resources, and Admin Assets routes are wired", () => {
    const byPath = Object.fromEntries(hubRoutes.map((r) => [r.path, r]));
    assert.equal(byPath["/hub/teacher/values"]?.screen, "humanValues");
    assert.equal(byPath["/hub/teacher/parents"]?.screen, "teacherMeetings");
    assert.equal(byPath["/hub/teacher/resources"]?.screen, "teacherResources");
    assert.equal(byPath["/hub/admin/assets"]?.screen, "assetsManager");
    assert.equal(byPath["/hub/search"]?.screen, "hubSearch");
    assert.equal(byPath["/hub/help"]?.screen, "hubHelp");
  });
});
