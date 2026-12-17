import { cp, mkdir, writeFile } from "node:fs/promises";

await mkdir("dist", { recursive: true });
await cp("index.html", "dist/index.html");
await writeFile("dist/_headers", "/*\n  X-Robots-Tag: noindex, nofollow\n");
console.log("backoffice build ok");
