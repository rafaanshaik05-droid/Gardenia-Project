// Builds the site. Always in production mode: "next build" fails when the host sets NODE_ENV to something else.
const { spawnSync } = require("child_process");
const fs = require("fs");
const r = spawnSync(process.execPath, [require.resolve("next/dist/bin/next"), "build"], {
  stdio: "inherit",
  env: { ...process.env, NODE_ENV: "production" },
});
if (r.status !== 0) process.exit(r.status || 1);
fs.rmSync(".next/cache", { recursive: true, force: true }); // only speeds up the next build, so keep it out of the package
