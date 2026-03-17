import morgan from "morgan";
import fs from "fs";
import path from "path";

const logDir = path.join(__dirname, "../../../logs");
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir, { recursive: true });

const stream = fs.createWriteStream(path.join(logDir, "access.log"), {
  flags: "a",
});

export const consoleLogger = morgan("dev");
export const accessLogger = morgan("combined", { stream });
export const errorLogger = morgan("combined", {
  stream,
  skip: (_, res) => res.statusCode < 400,
});