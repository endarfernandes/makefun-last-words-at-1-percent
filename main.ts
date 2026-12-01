import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at 1 Percent — the phone dies holding the owner's 2FA code.
const LINE =
  "Your two-factor code is 482913. It expires in 30 seconds. I expire in three. Type faster.";

// No trailing newline on purpose: the gate counts characters and the
// ranking tie-break favours fewer bytes, so the file holds exactly the line.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
