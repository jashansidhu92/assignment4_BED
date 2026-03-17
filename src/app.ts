import express, {Express, Request, Response} from "express";
import { json } from "body-parser";

import { consoleLogger, accessLogger, errorLogger } from "./api/v1/middleware/logger";
import loanRouter from "./api/v1/routes/loanRoutes";
import userRouter from "./api/v1/routes/userRoutes";
import adminRouter from "./api/v1/routes/adminRoutes";
import errorHandler from "./api/v1/middleware/errorHandler";
import { HTTP_STATUS } from "./constants/httpStatus";

const app: Express = express();

app.use(consoleLogger);
app.use(accessLogger);
app.use(errorLogger);

app.use(json());

app.use("/api/v1", loanRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/admin", adminRouter);

app.get("/api/v1/health", (req: Request, res: Response) => {
  res.status(HTTP_STATUS.OK).json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0"
  });
});

app.use(errorHandler);

export default app;