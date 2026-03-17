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
  _req: Request,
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
    const id = Number(req.params.id);
    const loan = await service.getLoanById(id);
    res.status(HTTP_STATUS.OK).json(loan);
  } catch (e) {
    next(e);
  }
};

// UPDATE LOAN
export const updateLoanHandler = async (
  req: Request<
    { id: string },
    {},
    Partial<{
      applicant: string;
      amount: number;
      status: "pending" | "under_review" | "approved" | "rejected" | "flagged";
    }>
  >,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = Number(req.params.id);
    const loan = await service.updateLoan(id, req.body);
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
    const id = Number(req.params.id);
    await service.deleteLoan(id);
    res.status(HTTP_STATUS.OK).json({ message: "Loan deleted" });
  } catch (e) {
    next(e);
  }
};