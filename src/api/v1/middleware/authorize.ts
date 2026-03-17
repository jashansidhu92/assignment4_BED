import { Request, Response, NextFunction } from "express";
import { AuthorizationError } from "../errors/errors";

interface Options {
  hasRole: string[];
}

const isAuthorized = (opts: Options) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { role } = res.locals;

    if (!role) {
      return next(new AuthorizationError("No role found"));
    }

    if (!opts.hasRole.includes(role)) {
      return next(new AuthorizationError("Insufficient permissions"));
    }

    next();
  };
};

export default isAuthorized;