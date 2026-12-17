import { test } from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

test("build produces dist/index.html and _headers", () => {
  execFileSync("npm", ["run", "build"], { stdio: "inherit" });
  if (!existsSync("dist/index.html")) throw new Error("dist/index.html missing");
  if (!existsSync("dist/_headers")) throw new Error("dist/_headers missing");
  const html = readFileSync("dist/index.html", "utf8");
  if (!html.includes("Engineering Forge")) throw new Error("title missing");
});
