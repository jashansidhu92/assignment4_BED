import { LoanApplication } from "../models/loanModel";

let loans: LoanApplication[] = [];

export const createLoan = async (data: any): Promise<LoanApplication> => {
    const loan: LoanApplication = {
        id: Date.now().toString(),
        applicant: data.applicant,
        amount: data.amount,
        status: "pending",
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    loans.push(loan);
    return loan;
};

export const getAllLoans = async (): Promise<LoanApplication[]> => loans;

export const getLoanById = async (id: string): Promise<LoanApplication> => {
    const loan = loans.find(l => l.id === id);
    if (!loan) throw new Error("Loan not found");
    return loan;
};

export const updateLoan = async (id: string, data: any): Promise<LoanApplication> => {
    const loan = await getLoanById(id);

    if (data.applicant !== undefined) loan.applicant = data.applicant;
    if (data.amount !== undefined) loan.amount = data.amount;
    if (data.status !== undefined) loan.status = data.status;

    loan.updatedAt = new Date();

    return loan;
};

export const deleteLoan = async (id: string): Promise<void> => {
    loans = loans.filter(l => l.id !== id);
};