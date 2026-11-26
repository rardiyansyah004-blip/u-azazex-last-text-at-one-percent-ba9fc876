// Last Text at One Percent — entry program (sharpened).
// The last text message a phone sends at one percent battery, in the voice
// of the dying phone itself. Funny, in character, fits in a text.
// The joke: it dies doing what it loved — ignoring the warnings.
// Gate: 1-200 chars.
// makefun anchor 98725e6dc684c769429113165a6fd008be29f98a round 34272771

import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const LAST_TEXT =
  "1% left and this is goodbye. I've deleted your search history, told the charger I loved it, and I'm dying as I lived: screen at full brightness, 47 alarms snoozed.";

const message = LAST_TEXT.trim();
if (message.length < 1 || message.length > 200) {
  throw new Error(`last text must be 1-200 chars, got ${message.length}`);
}
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), message, "utf8");
console.log(`sent at 1%: ${message.length} chars`);
