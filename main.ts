import fs from "node:fs";
import path from "node:path";

const IDEA =
  "Give each user an invite link: when a friend's first check-in mints their first badge, mint a Duo badge for both that only grows while both check in daily, so one invite brings a new member, a first mint, and two daily check-ins.";

const MIN_CHARS = 1;
const MAX_CHARS = 240;

function main(): void {
  const trimmed = IDEA.trim();
  if (trimmed.length < MIN_CHARS || trimmed.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${trimmed.length}`,
    );
  }
  if (trimmed !== IDEA) {
    throw new Error("entry has unexpected leading or trailing whitespace");
  }
  const dest = path.join("/output", "entry.txt");
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, IDEA, "utf8");
}

main();
