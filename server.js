// Starts the built site. Always in production mode, whatever NODE_ENV the host sets. The host sets PORT.
process.env.NODE_ENV = "production";
process.argv.splice(2, 0, "start", "-H", "0.0.0.0", "-p", process.env.PORT || "3000");
require("next/dist/bin/next");
