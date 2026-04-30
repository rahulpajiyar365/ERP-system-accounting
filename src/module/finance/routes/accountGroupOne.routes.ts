import { Router } from "express";

import { authMiddleware } from "../../../middleware/auth.middleware";
import {requireRole} from "../../../middleware/require-role.middleware"
import { Role } from "../../../../prisma/generated/enums";
import { accountGroupOneController } from "../controller/accountGroupOne.controller";


export const accountOneRouter = Router();

accountOneRouter.post("/",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupOneController.createAccountGroupOne);
accountOneRouter.get("/",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupOneController.getAccountGroupOneAllDataInThatCompany);
accountOneRouter.delete("/",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupOneController.deleteAccountGroupOne);
accountOneRouter.patch("/",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupOneController.updateAccountGroupOne);
accountOneRouter.post("/code",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupOneController.accountGroupOneCodeGenerator);
accountOneRouter.post("/search",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), accountGroupOneController.searchAccountGroupOne);

