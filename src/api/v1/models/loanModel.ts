export interface LoanApplication {
    id: string;
    applicant: string;
    amount: number;
    status: string;
    createdAt: Date;
    updatedAt: Date;
}