// Student Life tabs (user brief, 30 Nov 2026): order, addresses, panels, photos and the forms they link to.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { childrenOf, resolvePath } from "../src/data/siteMap.js";
import { CANTEEN_PHOTO, STEP_INSIDE_PHOTOS, PHOTOS, STUDENT_LIFE_TABS, WEEKLY_MENU } from "../src/data/studentLife.js";
import { FORM } from "../functions/forms-registry.js";

const panels = readFileSync(new URL("../src/pages/StudentLifePanels.jsx", import.meta.url), "utf8");
const tabs = childrenOf("/school-life").filter((entry) => entry.tab && !entry.alias);
const publicFile = (path) => new URL(`../public${path}`, import.meta.url);

describe("Student Life tabs", () => {
  test("run in the School's order, starting with Before the First Bell", () => {
    assert.deepEqual(tabs.map((entry) => entry.label), ["Before the First Bell", "What We Wear at SRSS", "How We Dine at SRSS", "Sports", "Arts & Culture", "Service", "Student Leadership", "Events", "Facilities at SRSS", "Step inside SRSS."]);
    assert.deepEqual(tabs.map((entry) => entry.tab), STUDENT_LIFE_TABS);
  });
  test("each open their own panel, scrolled to the tabs", () => {
    for (const entry of tabs) {
      assert.ok(panels.includes(`"${entry.tab}": `) || panels.includes(` ${entry.tab}: `), entry.tab);
      assert.equal(entry.anchor, "student-life-tabs", entry.path);
    }
  });
  test("earlier addresses for stories, achievements and the gallery open Step inside SRSS.", () => {
    for (const path of ["/school-life/stories", "/school-life/achievements", "/school-life/gallery"]) assert.equal(resolvePath(path).entry.tab, "step-inside", path);
    assert.equal(resolvePath("/school-life/achievements").entry.category, "Achievements");
    for (const path of ["/student-life/stories", "/student-life/achievements", "/student-life/gallery"]) {
      const { redirect } = resolvePath(path);
      assert.equal(resolvePath(redirect).entry.tab, "step-inside", path);
    }
  });
  test("every photograph exists in each listed size and has alternative text", () => {
    for (const photo of [...Object.values(PHOTOS), CANTEEN_PHOTO]) {
      assert.ok(photo.alt.length > 20, photo.id);
      for (const candidate of photo.srcSet.split(", ")) assert.ok(existsSync(publicFile(candidate.split(" ")[0])), candidate);
      assert.ok(existsSync(publicFile(`/assets/photos/student-life/originals/${photo.id}.webp`)), `${photo.id} original`);
    }
    assert.equal(new Set(STEP_INSIDE_PHOTOS).size, Object.keys(PHOTOS).length);
  });
  test("the weekly menu covers Monday to Friday", () => {
    assert.deepEqual(WEEKLY_MENU.map((day) => day.day), ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);
  });
});

describe("Student Life forms", () => {
  test("uniform and sports attire orders use public form B19, which says how long orders take", () => {
    assert.equal(FORM.B19.availability, "public");
    assert.match(FORM.B19.intro, /at least 4–6 weeks/);
    const order = FORM.B19.fields.find((field) => field.key === "order");
    for (const choice of ["School uniform", "SRSS sports attire"]) {
      assert.ok(order.options.includes(choice));
      assert.ok(panels.includes(`order("${choice}")`), choice);
    }
  });
  test("food allergies go to the restricted parent form B18", () => {
    assert.equal(FORM.B18.audience, "parent");
    assert.equal(FORM.B18.restricted, true);
    assert.ok(FORM.B18.fields.find((field) => field.key === "requirement").options.includes("A food allergy"));
    assert.ok(panels.includes('href="/hub/requests/new/B18"'));
  });
});
