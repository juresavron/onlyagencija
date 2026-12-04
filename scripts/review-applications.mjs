// Local, read-only application review. Never exposes applications over HTTP.
import { readFile } from "node:fs/promises";
const file =
  process.env.ONLYAGENCIJA_APPLICATIONS_PATH ||
  "/workspace/.data/onlyagencija/applications.jsonl";
const args = process.argv.slice(2);
if (args.length && (args.length !== 2 || args[0] !== "--reference")) {
  console.error(
    "Usage: node scripts/review-applications.mjs [--reference OA-...]",
  );
  process.exitCode = 1;
} else {
  let content;
  try {
    content = await readFile(file, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    content = "";
  }
  const records = content
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line));
  if (args[0] === "--reference") {
    const record = records.find((record) => record.reference === args[1]);
    if (!record) {
      console.error("Application not found.");
      process.exitCode = 1;
    } else console.log(JSON.stringify(record, null, 2));
  } else {
    console.log(`${records.length} saved application(s).`);
    if (records.length)
      console.table(
        records.map(({ reference, createdAt, market, status, photos }) => ({
          reference,
          createdAt,
          market,
          status,
          photos: photos?.length ?? 0,
        })),
      );
    console.log("Use --reference OA-... to review one application privately.");
  }
}
