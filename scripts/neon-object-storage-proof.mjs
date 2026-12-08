import { Files } from "files-sdk";
import { neon } from "files-sdk/neon";

const files = new Files({
  adapter: neon({ bucket: "uploads" }),
});

const now = new Date().toISOString();
const key = `proof/neon-proof-${Date.now()}.txt`;
const content = `Neon object storage proof upload at ${now}`;

await files.upload(key, content, { contentType: "text/plain" });
const listed = await files.list({ prefix: "proof/" });
const downloaded = await files.download(key);
const readBack = await downloaded.text();

console.log(`UPLOAD_KEY=${key}`);
console.log(`LIST_COUNT=${listed.items.length}`);
console.log(`LIST_MATCH=${listed.items.some((item) => item.key === key)}`);
console.log(`READ_BACK=${readBack}`);
