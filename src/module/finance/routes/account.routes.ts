import { Router } from "express";

import { authMiddleware } from "../../../middleware/auth.middleware";
import {requireRole} from "../../../middleware/require-role.middleware"
import { Role } from "../../../../prisma/generated/enums";

import { accountGroupController } from "../controller/accountGroup.controller";

export const accountRouter = Router();


accountRouter.post("/account-group",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupController.createAccountGroup);
<<<<<<< HEAD

accountRouter.get("/account-group", authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupController.getAccountGroup);
=======
accountRouter.get("/account-group",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupController.getAccountGroupAllDataInThatCompany);
accountRouter.delete("/account-group",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupController.deleteAccountGroup);
accountRouter.patch("/account-group",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupController.updateAccountGroup);
accountRouter.post("/code",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupController.codeGenerate);
accountRouter.post("/account-group/search",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupController.searchAccountGroup);

>>>>>>> subaccount-controller
