// JSONL object filter (Node 22, standard library only).
//
// Grader contract: started with no argument, read the only file
// /input/<id>.in and write the passing lines to /output/<id>.out.
// A line ends at LF (0x0A) and nowhere else: a CR before it is a byte
// of the line and is written back with the line, followed by one LF.
// A line passes when the whole line parses, per RFC 8259, as a single
// JSON value whose top level is an object. Passing lines are written
// byte for byte, in input order; everything else leaves nothing.
// An empty input still produces an (empty) output file.
//
// The brief's own interface is also honoured: with one command-line
// argument naming a file, the passing lines go to standard output.

const fs = require("node:fs");
const path = require("node:path");

const LF = 0x0a;
const LF_BUFFER = Buffer.from([LF]);

// Decide one line, given as the byte range [start, end) of `data`
// (the LF that ends it is not included). JSON.parse accepts exactly
// the RFC 8259 grammar, so it is the judge; the scan before it only
// skips lines that cannot possibly be objects, which keeps huge
// arrays, strings and numbers from being parsed at all.
function isObjectLine(data, start, end) {
  let i = start;
  // JSON white space inside a line: space, tab and CR (LF ends it).
  while (i < end && (data[i] === 0x20 || data[i] === 0x09 || data[i] === 0x0d)) {
    i++;
  }
  if (i >= end || data[i] !== 0x7b) {
    // Blank line, or the first mark is not "{".
    return false;
  }
  let value;
  try {
    value = JSON.parse(data.toString("utf8", start, end));
  } catch {
    return false;
  }
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

// Filter a whole file held in memory (at most 20,000,000 bytes by the
// brief) and return the answer bytes. Line ends are found with the
// native Buffer.indexOf scan rather than a byte-at-a-time loop, and
// the answer length is tallied as parts are collected so the final
// concat allocates exactly once.
function filterBytes(data) {
  const parts = [];
  let answerLength = 0;
  let lineStart = 0;
  for (;;) {
    const lfAt = data.indexOf(LF, lineStart);
    if (lfAt === -1) {
      break;
    }
    if (isObjectLine(data, lineStart, lfAt)) {
      parts.push(data.subarray(lineStart, lfAt), LF_BUFFER);
      answerLength += lfAt - lineStart + 1;
    }
    lineStart = lfAt + 1;
  }
  // A last line with no LF after it is a line like any other. When the
  // file ends with an LF (or is empty) no further line follows it.
  if (lineStart < data.length && isObjectLine(data, lineStart, data.length)) {
    parts.push(data.subarray(lineStart, data.length), LF_BUFFER);
    answerLength += data.length - lineStart + 1;
  }
  return Buffer.concat(parts, answerLength);
}

function main() {
  const arg = process.argv[2];
  if (arg !== undefined) {
    process.stdout.write(filterBytes(fs.readFileSync(arg)));
    return;
  }
  const names = fs
    .readdirSync("/input")
    .filter((name) => name.endsWith(".in"))
    .sort();
  fs.mkdirSync("/output", { recursive: true });
  for (const name of names) {
    const id = name.slice(0, -".in".length);
    const data = fs.readFileSync(path.join("/input", name));
    fs.writeFileSync(path.join("/output", id + ".out"), filterBytes(data));
  }
}

main();
