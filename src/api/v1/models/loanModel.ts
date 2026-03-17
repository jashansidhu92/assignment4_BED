export interface LoanApplication {
    id: number;
    applicant: string;
    amount: number;
    status: string;
    createdAt: Date;
    updatedAt: Date;
}