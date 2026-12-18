// Paperwork runner for boost-x-daily-20261217-2000.
//
// The four quote posts already exist on X; this program does not talk to
// the network at all. Its whole job is to sanity-check the POSTS.json
// manifest sitting next to it and hand an untouched copy to the output
// directory, so the submitted artifact is exactly the list that was
// validated. Everything here is deterministic: same input, same output.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Where the entry files live, and where the checked manifest should land.
// Both can be pointed elsewhere for local runs; the defaults match the
// layout the bounty harness provides.
const botDir: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A canonical post URL: https scheme, x.com host, a handle made of the
// characters X allows in usernames, then /status/ and a numeric id.
// Anchored at both ends so trailing query strings or extra path segments
// are rejected rather than silently accepted.
const POST_URL: RegExp =
  /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;

interface Manifest {
  posts: unknown;
}

function fail(reason: string): never {
  throw new Error(`POSTS.json rejected: ${reason}`);
}

// Read and parse the manifest, turning unreadable or malformed input into
// a plain-language failure instead of a raw stack from deep in the parser.
// A leading UTF-8 BOM (some editors add one when saving) is stripped
// before parsing, since JSON.parse rejects it; the file on disk is left
// untouched, so the byte-for-byte copy in main() is unaffected.
function loadManifest(manifestPath: string): Manifest {
  let raw: string;
  try {
    raw = readFileSync(manifestPath, "utf8");
  } catch {
    fail(`cannot read ${manifestPath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw!.replace(/^\uFEFF/, ""));
  } catch {
    fail("file is not valid JSON");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("top level must be a JSON object");
  }
  return parsed as Manifest;
}

// Enforce the bounty rules on the list itself: between one and four
// entries, every entry a well-formed post URL, all of them from a single
// account, and no entry repeated. Returns the shared handle for the log.
function checkPosts(posts: unknown): string {
  if (!Array.isArray(posts)) {
    fail('"posts" must be an array');
  }
  if (posts.length === 0) {
    fail('"posts" must not be empty');
  }
  if (posts.length > 4) {
    fail(`"posts" holds ${posts.length} entries, at most 4 are allowed`);
  }

  const seen = new Set<string>();
  let handle: string | null = null;

  for (const entry of posts) {
    if (typeof entry !== "string") {
      fail("every entry in \"posts\" must be a string URL");
    }
    const match = POST_URL.exec(entry);
    if (match === null) {
      fail(`not an https://x.com/<handle>/status/<id> URL: ${entry}`);
    }
    const owner = match[1].toLowerCase();
    if (handle === null) {
      handle = owner;
    } else if (owner !== handle) {
      fail(`posts come from more than one account (@${handle} and @${owner})`);
    }
    if (seen.has(entry)) {
      fail(`duplicate post URL: ${entry}`);
    }
    seen.add(entry);
  }

  return handle!;
}

function main(): void {
  const manifestPath = join(botDir, "POSTS.json");
  const manifest = loadManifest(manifestPath);
  const handle = checkPosts(manifest.posts);
  const count = (manifest.posts as unknown[]).length;

  // Copy the original file byte for byte rather than re-serializing the
  // parsed value, so formatting in the repo is what the grader receives.
  mkdirSync(outputDir, { recursive: true });
  const destination = join(outputDir, "POSTS.json");
  copyFileSync(manifestPath, destination);

  console.log(
    `validated ${count} post(s) from @${handle}; wrote ${destination}`,
  );
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
