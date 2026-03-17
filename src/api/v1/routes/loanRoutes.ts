import express from "express";
import * as controller from "../controllers/loanController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router = express.Router();

// CREATE
router.post("/", authenticate, isAuthorized({ hasRole: ["admin", "manager"] }), controller.createLoanHandler);

// READ
router.get("/", authenticate, isAuthorized({hasRole: ['admin', 'manager', 'officer']}), controller.getAllLoansHandler);
router.get("/:id", authenticate, isAuthorized({hasRole: ['admin', 'manager', 'officer']}), controller.getLoanByIdHandler);

// UPDATE
router.put("/:id", authenticate, isAuthorized({ hasRole: ["admin", "manager"] }), controller.updateLoanHandler);

// DELETE
router.delete("/:id", authenticate, isAuthorized({ hasRole: ["admin"] }), controller.deleteLoanHandler);

export default router;