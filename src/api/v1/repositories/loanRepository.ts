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

const toDateSafe = (value: unknown): Date => {
  if (!value) {
    return new Date();
  }

  if (value instanceof Date) {
    return value;
  }

  if (
    typeof value === "object" &&
    value !== null &&
    "toDate" in value &&
    typeof (value as { toDate: () => Date }).toDate === "function"
  ) {
    return (value as { toDate: () => Date }).toDate();
  }

  return new Date(value as string | number | Date);
};

const mapLoan = (
  id: string,
  data: FirebaseFirestore.DocumentData
): LoanApplication => ({
  id: Number(id),
  applicant: data.applicant,
  amount: data.amount,
  status: data.status,
  createdAt: toDateSafe(data.createdAt),
  updatedAt: toDateSafe(data.updatedAt),
});

export const createLoan = async (
  data: CreateLoanInput
): Promise<LoanApplication> => {
  try {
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
  } catch (error) {
    console.error("Repository createLoan error:", error);
    throw error;
  }
};

export const getAllLoans = async (): Promise<LoanApplication[]> => {
  try {
    console.log("Repository getAllLoans hit");

    const snapshot = await db.collection(LOANS_COLLECTION).get();

    console.log("Loans snapshot size:", snapshot.size);

    return snapshot.docs.map((doc) => {
      const data = doc.data();
      console.log("Loan doc:", doc.id, data);
      return mapLoan(doc.id, data);
    });
  } catch (error) {
    console.error("Repository getAllLoans error:", error);
    throw error;
  }
};

export const getLoanById = async (
  id: number
): Promise<LoanApplication | null> => {
  try {
    const doc = await db.collection(LOANS_COLLECTION).doc(String(id)).get();

    if (!doc.exists) {
      return null;
    }

    return mapLoan(doc.id, doc.data()!);
  } catch (error) {
    console.error("Repository getLoanById error:", error);
    throw error;
  }
};

export const updateLoan = async (
  id: number,
  data: UpdateLoanInput
): Promise<LoanApplication | null> => {
  try {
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
  } catch (error) {
    console.error("Repository updateLoan error:", error);
    throw error;
  }
};

export const deleteLoan = async (id: number): Promise<boolean> => {
  try {
    const loanRef = db.collection(LOANS_COLLECTION).doc(String(id));
    const existing = await loanRef.get();

    if (!existing.exists) {
      return false;
    }

    await loanRef.delete();
    return true;
  } catch (error) {
    console.error("Repository deleteLoan error:", error);
    throw error;
  }
};