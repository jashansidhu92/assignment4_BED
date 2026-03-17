import { Request, Response, NextFunction } from "express";
import isAuthorized from "../src/api/v1/middleware/authorize";

describe("authorize middleware", () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    req = {};
    res = {
      locals: {},
    };
    next = jest.fn();
    jest.clearAllMocks();
  });

  it("should call next with AuthorizationError when no role is found", () => {
    const middleware = isAuthorized({ hasRole: ["admin"] });

    middleware(req as Request, res as Response, next);

    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "No role found",
      })
    );
  });

  it("should call next with AuthorizationError when role is not allowed", () => {
    res.locals = {
      role: "officer",
    };

    const middleware = isAuthorized({ hasRole: ["admin", "manager"] });

    middleware(req as Request, res as Response, next);

    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "Insufficient permissions",
      })
    );
  });

  it("should call next when role is allowed", () => {
    res.locals = {
      role: "admin",
    };

    const middleware = isAuthorized({ hasRole: ["admin", "manager"] });

    middleware(req as Request, res as Response, next);

    expect(next).toHaveBeenCalledWith();
  });

  it("should allow manager when manager is in allowed roles", () => {
    res.locals = {
      role: "manager",
    };

    const middleware = isAuthorized({ hasRole: ["admin", "manager"] });

    middleware(req as Request, res as Response, next);

    expect(next).toHaveBeenCalledWith();
  });
});