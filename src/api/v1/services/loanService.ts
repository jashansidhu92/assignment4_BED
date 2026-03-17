import { LoanApplication } from "../models/loanModel";
import * as loanRepository from "../repositories/loanRepository";

type CreateLoanInput = {
    applicant: string;
    amount: number;
};

type UpdateLoanInput = Partial<{
    applicant: string;
    amount: number;
    status: LoanApplication["status"];
}>;

export const createLoan = async (
    data: CreateLoanInput
): Promise<LoanApplication> => {
    if (!data.applicant || typeof data.applicant !== "string") {
        throw new Error("Applicant is required");
    }

    if (typeof data.amount !== "number" || Number.isNaN(data.amount) || data.amount <= 0) {
        throw new Error("Amount must be a valid number greater than 0");
    }

    return loanRepository.createLoan({
        applicant: data.applicant.trim(),
        amount: data.amount,
    });
};

export const getAllLoans = async (): Promise<LoanApplication[]> => {
    return loanRepository.getAllLoans();
};

export const getLoanById = async (id: number): Promise<LoanApplication> => {
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("Invalid loan id");
    }

    const loan = await loanRepository.getLoanById(id);

    if (!loan) {
        throw new Error("Loan not found");
    }

    return loan;
};

export const updateLoan = async (
    id: number,
    data: UpdateLoanInput
): Promise<LoanApplication> => {
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("Invalid loan id");
    }

    if (
        data.applicant === undefined &&
        data.amount === undefined &&
        data.status === undefined
    ) {
        throw new Error("At least one field is required to update");
    }

    if (data.applicant !== undefined) {
        if (typeof data.applicant !== "string" || !data.applicant.trim()) {
            throw new Error("Applicant must be a non-empty string");
        }
        data.applicant = data.applicant.trim();
    }

    if (data.amount !== undefined) {
        if (typeof data.amount !== "number" || Number.isNaN(data.amount) || data.amount <= 0) {
            throw new Error("Amount must be a valid number greater than 0");
        }
    }

    if (data.status !== undefined) {
        const allowedStatuses: LoanApplication["status"][] = [
            "pending",
            "under_review",
            "approved",
            "rejected",
            "flagged",
        ];

        if (!allowedStatuses.includes(data.status)) {
            throw new Error("Invalid loan status");
        }
    }

    const updatedLoan = await loanRepository.updateLoan(id, data);

    if (!updatedLoan) {
        throw new Error("Loan not found");
    }

    return updatedLoan;
};

export const deleteLoan = async (id: number): Promise<void> => {
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("Invalid loan id");
    }

    const deleted = await loanRepository.deleteLoan(id);

    if (!deleted) {
        throw new Error("Loan not found");
    }
};