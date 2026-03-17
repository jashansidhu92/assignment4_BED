import express, {Express, Request, Response} from "express";
import { json } from "body-parser";
import { consoleLogger, accessLogger, errorLogger } from "./api/v1/middleware/logger";
import loanRouter from "./api/v1/routes/loanRoutes";
import errorHandler from "./api/v1/middleware/errorHandler";
import { HTTP_STATUS } from "./constants/httpStatus";
import adminRouter from './api/v1/routes/adminRoutes';
import userRouter from './api/v1/routes/userRoutes';
import authRouter from './api/v1/routes/authRoutes';

const app: Express = express();

app.use(consoleLogger);
app.use(accessLogger);
app.use(errorLogger);

app.use(json());
app.get("/api/v1/health", (req: Request, res: Response) => {
  res.status(HTTP_STATUS.OK).json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0"
  });
});
app.use("/api/v1", loanRouter);
app.use('/api/v1/admin', adminRouter);
app.use('/api/v1/user', userRouter);
app.use('/api/v1/auth', authRouter);


app.use(errorHandler);

export default app;