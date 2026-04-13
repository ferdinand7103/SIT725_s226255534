/**
 * SIT725 – 5.4D Validation Tests (MANDATORY TEMPLATE)
 *
 * HOW TO RUN: (Node.js 18+ is required)
 *   1. Start MongoDB
 *   2. Start your server (npm start)
 *   3. node validation-tests.js
 *
 * DO NOT MODIFY:
 *   - Output format (TEST|, SUMMARY|, COVERAGE|)
 *   - test() function signature
 *   - Exit behaviour
 *   - coverageTracker object
 *   - Logging structure
 *
 * YOU MUST:
 *   - Modify makeValidBook() to satisfy your schema rules
 *   - Add sufficient tests to meet coverage requirements
 */

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const API_BASE = "/api/books";

// =============================
// INTERNAL STATE (DO NOT MODIFY)
// =============================

const results = [];

const coverageTracker = {
  CREATE_FAIL: 0,
  UPDATE_FAIL: 0,
  TYPE: 0,
  REQUIRED: 0,
  BOUNDARY: 0,
  LENGTH: 0,
  TEMPORAL: 0,
  UNKNOWN_CREATE: 0,
  UNKNOWN_UPDATE: 0,
  IMMUTABLE: 0,
};

// =============================
// OUTPUTS FORMAT (DO NOT MODIFY)
// =============================

function logHeader(uniqueId) {
  console.log("SIT725_VALIDATION_TESTS");
  console.log(`BASE_URL=${BASE_URL}`);
  console.log(`API_BASE=${API_BASE}`);
  console.log(`INFO|Generated uniqueId=${uniqueId}`);
}

function logResult(r) {
  console.log(
    `TEST|${r.id}|${r.name}|${r.method}|${r.path}|expected=${r.expected}|actual=${r.actual}|pass=${r.pass ? "Y" : "N"}`
  );
}

function logSummary() {
  const failed = results.filter(r => !r.pass).length;
  console.log(
    `SUMMARY|pass=${failed === 0 ? "Y" : "N"}|failed=${failed}|total=${results.length}`
  );
  return failed === 0;
}

function logCoverage() {
  console.log(
    `COVERAGE|CREATE_FAIL=${coverageTracker.CREATE_FAIL}` +
    `|UPDATE_FAIL=${coverageTracker.UPDATE_FAIL}` +
    `|TYPE=${coverageTracker.TYPE}` +
    `|REQUIRED=${coverageTracker.REQUIRED}` +
    `|BOUNDARY=${coverageTracker.BOUNDARY}` +
    `|LENGTH=${coverageTracker.LENGTH}` +
    `|TEMPORAL=${coverageTracker.TEMPORAL}` +
    `|UNKNOWN_CREATE=${coverageTracker.UNKNOWN_CREATE}` +
    `|UNKNOWN_UPDATE=${coverageTracker.UNKNOWN_UPDATE}` +
    `|IMMUTABLE=${coverageTracker.IMMUTABLE}`
  );
}

// =============================
// HTTP HELPER
// =============================

async function http(method, path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  return { status: res.status, text };
}

// =============================
// TEST REGISTRATION FUNCTION
// =============================

async function test({ id, name, method, path, expected, body, tags }) {

  const { status } = await http(method, path, body);
  const pass = status === expected;

  const result = { id, name, method, path, expected, actual: status, pass };
  results.push(result);
  logResult(result);

  // treat missing or invalid tags as []
  const safeTags = Array.isArray(tags) ? tags : [];

  safeTags.forEach(tag => {
    if (Object.prototype.hasOwnProperty.call(coverageTracker, tag)) {
      coverageTracker[tag]++;
    }
  });
}

// =============================
// STUDENT MUST MODIFY THESE
// =============================

function makeValidBook(id) {
  return {
    id,
    title: "Be Useful: Seven Tools for Life",
    author: "Arnold Schwarzenegger",
    year: 2023,
    genre: "Nonfiction",
    summary: "The world’s greatest bodybuilder. The world’s highest-paid movie star. The leader of the world’s sixth-largest economy. That these are the same person sounds like the setup to a joke, but this is no joke. This is Arnold Schwarzenegger. And this did not happen by accident.",
    price: "13.99"
  };
}

function makeValidUpdate() {
  return {
    title: "Norse Mythology",
    author: "Neil Gaiman",
    year: 2018,
    genre: "Fantasy",
    summary: "Neil Gaiman, long inspired by ancient mythology in creating the fantastical realms of his fiction, presents a bravura rendition of the Norse gods and their world from their origin though their upheaval in Ragnarok.",
    price: "8.18"
  };
}

// =============================
// REQUIRED BASE TESTS (DO NOT REMOVE)
// =============================

async function run() {

  const uniqueId = `b${Date.now()}`;
  logHeader(uniqueId);

  const createPath = API_BASE;
  const updatePath = (id) => `${API_BASE}/${id}`;

  // ---- T01 Valid CREATE ----
  await test({
    id: "T01",
    name: "Valid create",
    method: "POST",
    path: createPath,
    expected: 201,
    body: makeValidBook(uniqueId),
    tags: []
  });

  // ---- T02 Duplicate ID ----
  await test({
    id: "T02",
    name: "Duplicate ID",
    method: "POST",
    path: createPath,
    expected: 409,
    body: makeValidBook(uniqueId),
    tags: ["CREATE_FAIL"]
  });

  // ---- T03 Immutable ID ----
  await test({
    id: "T03",
    name: "Immutable ID on update",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), id: "b999" },
    tags: ["UPDATE_FAIL", "IMMUTABLE"]
  });

  // ---- T04 Unknown field CREATE ----
  await test({
    id: "T04",
    name: "Unknown field CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+1}`), hack: true },
    tags: ["CREATE_FAIL", "UNKNOWN_CREATE"]
  });

  // ---- T05 Unknown field UPDATE ----
  await test({
    id: "T05",
    name: "Unknown field UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), hack: true },
    tags: ["UPDATE_FAIL", "UNKNOWN_UPDATE"]
  });

  // =====================================
  // STUDENTS MUST ADD ADDITIONAL TESTS
  // =====================================
  // Add tests covering:
  // - REQUIRED
  // - TYPE
  // - BOUNDARY
  // - LENGTH
  // - TEMPORAL
  // - UPDATE_FAIL
  //
  // Each test must include appropriate tags.
  // =====================================
  // ---- T06 Missing title on CREATE ----
  await test({
    id: "T06",
    name: "Missing title on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ title, ...rest }) => rest)(makeValidBook(`b${Date.now()+2}`)),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  // ---- T07 Missing author on CREATE ----
  await test({
    id: "T07",
    name: "Missing author on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ author, ...rest }) => rest)(makeValidBook(`b${Date.now()+3}`)),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  // ---- T08 Missing year on CREATE ----
  await test({
    id: "T08",
    name: "Missing year on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ year, ...rest }) => rest)(makeValidBook(`b${Date.now()+4}`)),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  // ---- T09 Missing genre on CREATE ----
  await test({
    id: "T09",
    name: "Missing genre on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ genre, ...rest }) => rest)(makeValidBook(`b${Date.now()+5}`)),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  // ---- T10 Missing summary on CREATE ----
  await test({
    id: "T10",
    name: "Missing summary on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ summary, ...rest }) => rest)(makeValidBook(`b${Date.now()+6}`)),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  // ---- T11 Missing price on CREATE ----
  await test({
    id: "T11",
    name: "Missing price on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ price, ...rest }) => rest)(makeValidBook(`b${Date.now()+7}`)),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  // ---- T12 Missing id on CREATE ----
  await test({
    id: "T12",
    name: "Missing id on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ id, ...rest }) => rest)(makeValidBook(`b${Date.now()+8}`)),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  // ---- T13 year as non-numeric string ----
  await test({
    id: "T13",
    name: "year as non-numeric string",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+9}`), year: "notanumber" },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  // ---- T14 year as float (non-integer) ----
  await test({
    id: "T14",
    name: "year as float (non-integer)",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+10}`), year: 2020.5 },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  // ---- T15 price as non-numeric string ----
  await test({
    id: "T15",
    name: "price as non-numeric string",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+11}`), price: "abc" },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  // ---- T16 price = 0 (boundary: must be > 0) ----
  await test({
    id: "T16",
    name: "price zero on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+12}`), price: "0" },
    tags: ["CREATE_FAIL", "BOUNDARY"]
  });

  // ---- T17 price negative ----
  await test({
    id: "T17",
    name: "price negative on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+13}`), price: "-1.00" },
    tags: ["CREATE_FAIL", "BOUNDARY"]
  });

  // ---- T18 UPDATE price = 0 ----
  await test({
    id: "T18",
    name: "price zero on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), price: "0" },
    tags: ["UPDATE_FAIL", "BOUNDARY"]
  });

  // ---- T19 year below minimum (999) ----
  await test({
    id: "T19",
    name: "year below minimum range on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+14}`), year: 999 },
    tags: ["CREATE_FAIL", "TEMPORAL", "BOUNDARY"]
  });

  // ---- T20 year in future ----
  await test({
    id: "T20",
    name: "year in future on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+15}`), year: 2099 },
    tags: ["CREATE_FAIL", "TEMPORAL", "BOUNDARY"]
  });

  // ---- T21 UPDATE year in future ----
  await test({
    id: "T21",
    name: "year in future on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), year: 2099 },
    tags: ["UPDATE_FAIL", "TEMPORAL", "BOUNDARY"]
  });

  // ---- T22 title empty string (below min 1) ----
  await test({
    id: "T22",
    name: "title empty string on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+16}`), title: "" },
    tags: ["CREATE_FAIL", "LENGTH"]
  });

  // ---- T23 title too long (201 chars, max is 200) ----
  await test({
    id: "T23",
    name: "title too long on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+17}`), title: "A".repeat(201) },
    tags: ["CREATE_FAIL", "LENGTH"]
  });

  // ---- T24 author too short (1 char, min is 2) ----
  await test({
    id: "T24",
    name: "author too short on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+18}`), author: "A" },
    tags: ["CREATE_FAIL", "LENGTH"]
  });

  // ---- T25 summary too short (below min 20) ----
  await test({
    id: "T25",
    name: "summary too short on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+19}`), summary: "Too short." },
    tags: ["CREATE_FAIL", "LENGTH"]
  });

  // ---- T26 summary too long (1001 chars, max is 1000) ----
  await test({
    id: "T26",
    name: "summary too long on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+20}`), summary: "A".repeat(1001) },
    tags: ["CREATE_FAIL", "LENGTH"]
  });

  // ---- T27 UPDATE title empty string ----
  await test({
    id: "T27",
    name: "title empty string on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), title: "" },
    tags: ["UPDATE_FAIL", "LENGTH"]
  });

  // ---- T28 UPDATE summary too short ----
  await test({
    id: "T28",
    name: "summary too short on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), summary: "Too short." },
    tags: ["UPDATE_FAIL", "LENGTH"]
  });

  // ---- T29 UPDATE non-existent book (404) ----
  await test({
    id: "T29",
    name: "UPDATE non-existent book",
    method: "PUT",
    path: updatePath("nonexistent-id-99999"),
    expected: 404,
    body: makeValidUpdate(),
    tags: ["UPDATE_FAIL"]
  });

  const pass = logSummary();
  logCoverage();

  process.exit(pass ? 0 : 1);
}

run().catch(err => {
  console.error("ERROR", err);
  process.exit(2);
});