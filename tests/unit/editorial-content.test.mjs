import assert from "node:assert/strict";
import { test } from "node:test";
import { getPublishedLifeEntries } from "../../src/data/life.ts";
import { makeBoard, stepElementary, stepLife } from "../../src/components/playground/automata.ts";
import { getLatestWriting, getPublishedPosts } from "../../src/data/blog.ts";
import { getPublicResearch, getResearchPreview } from "../../src/data/research.ts";

test("writing previews ignore unpublished entries and choose a stable latest post", () => {
  const first = getPublishedPosts()[0];
  const records = [
    { ...first, slug: "old", publishedAt: "2025-01-01" },
    { ...first, slug: "undated", publishedAt: undefined },
    { ...first, slug: "new-b", publishedAt: "2026-03-04" },
    { ...first, slug: "new-a", publishedAt: "2026-03-04" },
    { ...first, slug: "future-draft", publishedAt: "2029-01-01", visibility: "draft" },
    { ...first, slug: "archived", publishedAt: "2030-01-01", visibility: "archived" },
  ];
  assert.deepEqual(getPublishedPosts(records).map(({ slug }) => slug), ["new-a", "new-b", "old", "undated"]);
  assert.equal(getLatestWriting(records).slug, "new-a");
  assert.equal(getLatestWriting([]), null);
  assert.equal(getLatestWriting(records.slice(-2)), null);
});

test("research previews prioritize a published ongoing thesis and exclude completed work", () => {
  const records = getPublicResearch();
  const thesis = records.find(({ kind }) => kind === "thesis");
  const completed = records.find(({ kind }) => kind === "project");
  const interest = records.find(({ kind }) => kind === "interest");
  const ongoing = { ...completed, status: "in-progress" };
  const draft = { ...thesis, visibility: "draft" };
  const archived = { ...interest, visibility: "archived" };

  assert.deepEqual(getPublicResearch([draft, interest, archived, thesis]), [interest, thesis]);
  assert.equal(getResearchPreview([interest, ongoing, thesis]), thesis);
  assert.equal(getResearchPreview([draft, interest, ongoing]), ongoing);
  assert.equal(getResearchPreview([completed, interest, draft]), interest);
  assert.equal(getResearchPreview([completed, draft, archived]), null);
  assert.equal(getResearchPreview([]), null);
});

test("Life filters private photo records even when the rest of the entry is ready", () => {
  const [published] = getPublishedLifeEntries();
  const privateEntry = { ...published, slug: "private", photo: { ...published.photo, publication: "private" } };
  assert.deepEqual(getPublishedLifeEntries([privateEntry, published]), [published]);
  assert.deepEqual(getPublishedLifeEntries([privateEntry]), []);
});

test("cellular automata advance by rule without wrapping edges", () => {
  const blinker = makeBoard("blinker");
  const verticalBlinker = stepLife(blinker);
  assert.equal(verticalBlinker.filter(Boolean).length, 3);
  assert.deepEqual(stepLife(verticalBlinker), blinker);
  const edge = makeBoard("blank");
  edge[0] = edge[1] = edge[7] = true;
  assert.deepEqual(stepLife(edge), makeBoard("blank"));
  const seed = [false, false, true, false, false];
  assert.deepEqual(stepElementary(seed, 30), [false, true, true, true, false]);
  assert.deepEqual(stepElementary(seed, 90), [false, true, false, true, false]);
  assert.deepEqual(stepElementary([true, false, false], 90), [false, true, false]);
});
