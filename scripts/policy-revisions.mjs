// Run after committing policy edits in a full checkout. A deployment may have no Git history.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
if (git("rev-parse", "--is-shallow-repository") !== "false") {
  throw new Error("Full Git history required");
}
const revisions = {};
const root = "content/policies/";
for (const file of git("ls-files", root).split("\n").filter(file => file.endsWith(".md"))) {
  const content = execFileSync("git", ["show", "HEAD:" + file]);
  revisions[file.slice(root.length)] = {
    date: git("log", "-1", "--format=%as", "--", file),
    digest: createHash("sha256").update(content).digest("hex"),
  };
}
writeFileSync("src/lib/policy-revisions.json", JSON.stringify(revisions, null, 2) + "\n");
