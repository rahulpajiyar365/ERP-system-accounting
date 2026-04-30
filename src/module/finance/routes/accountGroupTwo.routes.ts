import { Router } from "express";

import { authMiddleware } from "../../../middleware/auth.middleware";
import {requireRole} from "../../../middleware/require-role.middleware"
import { Role } from "../../../../prisma/generated/enums";
import { accountGroupTwoController } from "../controller/accountGroupTwo.controller";


export const accountTwoRouter = Router();

accountTwoRouter.post("/",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupTwoController.createAccountGroupTwo);
accountTwoRouter.get("/",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupTwoController.getAccountGroupTwoAllDataInThatCompany);
accountTwoRouter.delete("/",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupTwoController.deleteAccountGroupTwo);
accountTwoRouter.patch("/",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupTwoController.updateAccountGroupTwo);
accountTwoRouter.post("/code",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupTwoController.accountGroupTwoCodeGenerator);
accountTwoRouter.post("/search",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupTwoController.searchAccountGroupTwo);

