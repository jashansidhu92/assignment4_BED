import { Request, Response, NextFunction } from "express";
import { UserRecord } from "firebase-admin/auth";

import { auth } from "../../../config/firebaseConfig";
import { HTTP_STATUS } from '../../../constants/httpStatus';
import { ServiceError } from "../errors/errors"; 

export const getUserDetails = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
): Promise<void> => {
    const { id } = req.params;

    try {
        if (!id) {
            throw new ServiceError(
                "Invalid user id",
                "INVALID_USER_ID",
                HTTP_STATUS.BAD_REQUEST
            );
        }

        const user: UserRecord = await auth.getUser(id);

        res.status(HTTP_STATUS.OK).json({
            message: "User retrieved successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};