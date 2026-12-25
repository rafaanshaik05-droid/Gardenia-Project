// Starts the built site. GoDaddy sets PORT. Same as "npm start".
process.argv.splice(2, 0, "start", "-H", "0.0.0.0");
require("next/dist/bin/next");
