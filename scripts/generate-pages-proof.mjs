import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { Files } from "files-sdk";
import { neon } from "files-sdk/neon";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const outIndex = args.indexOf("--out");
const outFile = outIndex >= 0 ? args[outIndex + 1] : "site/proof-result.json";

if (outIndex >= 0 && !outFile) {
  throw new Error("Missing value for --out");
}

const outputPath = path.resolve(outFile);
await mkdir(path.dirname(outputPath), { recursive: true });

const now = new Date().toISOString();
const payload = `Neon Pages proof upload at ${now}`;

if (dryRun) {
  await writeFile(
    outputPath,
    JSON.stringify(
      {
        mode: "dry-run",
        generatedAt: now,
        note: "Dry run only. Configure workflow secrets/vars and run GitHub Pages workflow to execute real Neon upload/list/read.",
      },
      null,
      2,
    ),
  );
  console.log(`Wrote dry-run proof: ${outputPath}`);
  process.exit(0);
}

const required = [
  "AWS_ACCESS_KEY_ID",
  "AWS_SECRET_ACCESS_KEY",
  "AWS_ENDPOINT_URL_S3",
  "AWS_REGION",
];
for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

const files = new Files({ adapter: neon({ bucket: "uploads" }) });
const objectKey = `proof/pages-proof-${Date.now()}.txt`;

await files.upload(objectKey, payload, { contentType: "text/plain" });
const listed = await files.list({ prefix: "proof/" });
const downloaded = await files.download(objectKey);
const readBack = await downloaded.text();

await writeFile(
  outputPath,
  JSON.stringify(
    {
      mode: "live",
      generatedAt: now,
      objectKey,
      listCount: listed.items.length,
      listMatch: listed.items.some((item) => item.key === objectKey),
      readBack,
      commitSha: process.env.GITHUB_SHA ?? null,
    },
    null,
    2,
  ),
);

console.log(`Wrote live proof: ${outputPath}`);
