import { Request, Response, NextFunction } from "express";
import * as service from "../services/loanService";
import { HTTP_STATUS } from "../../../constants/httpStatus";

// CREATE LOAN
export const createLoanHandler = async (
  req: Request<{}, {}, { applicant: string; amount: number }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const loan = await service.createLoan(req.body);
    res.status(HTTP_STATUS.CREATED).json(loan);
  } catch (e) {
    next(e);
  }
};

// GET ALL LOANS
export const getAllLoansHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const loans = await service.getAllLoans();
    res.status(HTTP_STATUS.OK).json(loans);
  } catch (e) {
    next(e);
  }
};

// GET LOAN BY ID
export const getLoanByIdHandler = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const loan = await service.getLoanById(req.params.id);
    res.status(HTTP_STATUS.OK).json(loan);
  } catch (e) {
    next(e);
  }
};

// UPDATE LOAN
export const updateLoanHandler = async (
  req: Request<{ id: string }, {}, Partial<{ applicant: string; amount: number; status: string }>>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const loan = await service.updateLoan(req.params.id, req.body);
    res.status(HTTP_STATUS.OK).json(loan);
  } catch (e) {
    next(e);
  }
};

// DELETE LOAN
export const deleteLoanHandler = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    await service.deleteLoan(req.params.id);
    res.status(HTTP_STATUS.OK).json({ message: "Loan deleted" });
  } catch (e) {
    next(e);
  }
};