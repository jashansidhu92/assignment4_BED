import { Request, Response, NextFunction } from "express";
import authenticate from "../src/api/v1/middleware/authenticate";
import { auth } from "../src/config/firebaseConfig";
import { AuthenticationError } from "../src/api/v1/errors/errors";

jest.mock("../src/config/firebaseConfig", () => ({
  auth: {
    verifyIdToken: jest.fn(),
  },
}));

describe("authenticate middleware", () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    req = {
      headers: {},
    };

    res = {
      locals: {},
    };

    next = jest.fn();
    jest.clearAllMocks();
  });

  it("should call next with AuthenticationError when token is missing", async () => {
    await authenticate(req as Request, res as Response, next);

    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "Invalid or expired token",
      })
    );
  });

  it("should call next with AuthenticationError when token is invalid", async () => {
    req.headers = {
      authorization: "Bearer invalid-token",
    };

    (auth.verifyIdToken as jest.Mock).mockRejectedValue(
      new Error("Invalid token")
    );

    await authenticate(req as Request, res as Response, next);

    expect(auth.verifyIdToken).toHaveBeenCalledWith("invalid-token");
    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "Invalid or expired token",
      })
    );
  });

  it("should set uid and role in res.locals when token is valid", async () => {
    req.headers = {
      authorization: "Bearer valid-token",
    };

    (auth.verifyIdToken as jest.Mock).mockResolvedValue({
      uid: "abc123",
      role: "admin",
    });

    await authenticate(req as Request, res as Response, next);

    expect(auth.verifyIdToken).toHaveBeenCalledWith("valid-token");
    expect(res.locals).toEqual({
      uid: "abc123",
      role: "admin",
    });
    expect(next).toHaveBeenCalledWith();
  });

  it("should reject malformed authorization header", async () => {
    req.headers = {
      authorization: "InvalidHeaderFormat",
    };

    await authenticate(req as Request, res as Response, next);

    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "Invalid or expired token",
      })
    );
  });
});