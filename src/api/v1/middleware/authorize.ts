import { Request, Response, NextFunction } from "express";
import { auth } from "../../../config/firebaseConfig";
import { AuthenticationError } from "../errors/errors";

const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const header = req.headers.authorization;
    const token = header?.startsWith("Bearer ")
      ? header.split(" ")[1]
      : null;

    if (!token) throw new AuthenticationError("No token provided");

    const decoded = await auth.verifyIdToken(token);

    res.locals.uid = decoded.uid;
    res.locals.role = decoded.role;

    next();
  } catch {
    next(new AuthenticationError("Invalid or expired token"));
  }
};

export default authenticate;