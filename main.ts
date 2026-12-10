import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'd put 65% on this: by end-2027 over 80% of AI-agent payment value settles in stablecoins, under 5% in Bitcoin — agents need a stable unit; BTC stays in capped treasuries, not carts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
