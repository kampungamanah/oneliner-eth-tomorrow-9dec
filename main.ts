import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const call =
  "ETH falls tomorrow to $1,372 as the Fed's 25bp hike to 4.00-4.25% at 2:00pm ET today tightens dollar liquidity. " +
  "This call is wrong if ETH trades at $1,467.21.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, call, "utf8");
