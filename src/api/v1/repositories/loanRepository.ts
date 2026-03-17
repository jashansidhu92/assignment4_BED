import { db } from "../../../config/firebaseConfig";
import { LoanApplication } from "../models/loanModel";

const LOANS_COLLECTION = "loans";
const COUNTERS_COLLECTION = "counters";
const LOANS_COUNTER_DOC = "loans";

type CreateLoanInput = {
    applicant: string;
    amount: number;
};

type UpdateLoanInput = Partial<{
    applicant: string;
    amount: number;
    status: LoanApplication["status"];
}>;

const mapLoan = (
    id: string,
    data: FirebaseFirestore.DocumentData
): LoanApplication => ({
    id: Number(id),
    applicant: data.applicant,
    amount: data.amount,
    status: data.status,
    createdAt:
        data.createdAt?.toDate?.() instanceof Date
            ? data.createdAt.toDate()
            : new Date(data.createdAt),
    updatedAt:
        data.updatedAt?.toDate?.() instanceof Date
            ? data.updatedAt.toDate()
            : new Date(data.updatedAt),
});

export const createLoan = async (
    data: CreateLoanInput
): Promise<LoanApplication> => {
    const result = await db.runTransaction(async (transaction) => {
        const counterRef = db.collection(COUNTERS_COLLECTION).doc(LOANS_COUNTER_DOC);
        const counterSnap = await transaction.get(counterRef);

        let nextId = 1;

        if (!counterSnap.exists) {
            transaction.set(counterRef, { currentId: 1 });
        } else {
            const currentId = Number(counterSnap.data()?.currentId ?? 0);
            nextId = currentId + 1;
            transaction.update(counterRef, { currentId: nextId });
        }

        const now = new Date();

        const loanDoc = {
            applicant: data.applicant,
            amount: data.amount,
            status: "pending" as const,
            createdAt: now,
            updatedAt: now,
        };

        const loanRef = db.collection(LOANS_COLLECTION).doc(String(nextId));
        transaction.set(loanRef, loanDoc);

        return {
            id: nextId,
            ...loanDoc,
        };
    });

    return result;
};

export const getAllLoans = async (): Promise<LoanApplication[]> => {
    const snapshot = await db
        .collection(LOANS_COLLECTION)
        .orderBy("createdAt", "desc")
        .get();

    return snapshot.docs.map((doc) => mapLoan(doc.id, doc.data()));
};

export const getLoanById = async (id: number): Promise<LoanApplication | null> => {
    const doc = await db.collection(LOANS_COLLECTION).doc(String(id)).get();

    if (!doc.exists) {
        return null;
    }

    return mapLoan(doc.id, doc.data()!);
};

export const updateLoan = async (
    id: number,
    data: UpdateLoanInput
): Promise<LoanApplication | null> => {
    const loanRef = db.collection(LOANS_COLLECTION).doc(String(id));

    const existing = await loanRef.get();
    if (!existing.exists) {
        return null;
    }

    const updateData: Record<string, unknown> = {
        updatedAt: new Date(),
    };

    if (data.applicant !== undefined) {
        updateData.applicant = data.applicant;
    }

    if (data.amount !== undefined) {
        updateData.amount = data.amount;
    }

    if (data.status !== undefined) {
        updateData.status = data.status;
    }

    await loanRef.update(updateData);

    const updated = await loanRef.get();
    return mapLoan(updated.id, updated.data()!);
};

export const deleteLoan = async (id: number): Promise<boolean> => {
    const loanRef = db.collection(LOANS_COLLECTION).doc(String(id));
    const existing = await loanRef.get();

    if (!existing.exists) {
        return false;
    }

    await loanRef.delete();
    return true;
};