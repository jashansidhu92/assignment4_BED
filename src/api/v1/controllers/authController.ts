import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpStatus";

type SignInRequestBody = {
  email: string;
  password: string;
};

export const signIn = async (
  req: Request<{}, {}, SignInRequestBody>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: "email and password are required",
      });
      return;
    }

    const apiKey = 'AIzaSyBc3Wzcs2gCZKCOFRxQBIgBaIC7ggk0c_M'

    const firebaseResponse = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          returnSecureToken: true,
        }),
      }
    );

    const data = await firebaseResponse.json();

    if (!firebaseResponse.ok) {
      res.status(HTTP_STATUS.UNAUTHORIZED).json({
        message: data?.error?.message || "Invalid email or password",
      });
      return;
    }

    res.status(HTTP_STATUS.OK).json({
      message: "Sign in successful",
      idToken: data.idToken,
      refreshToken: data.refreshToken,
      expiresIn: data.expiresIn,
      localId: data.localId,
      email: data.email,
    });
  } catch (error) {
    next(error);
  }
};