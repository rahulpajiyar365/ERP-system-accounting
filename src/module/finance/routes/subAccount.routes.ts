import { Router } from "express";

import { authMiddleware } from "../../../middleware/auth.middleware";
import {requireRole} from "../../../middleware/require-role.middleware"
import { Role } from "../../../../prisma/generated/enums";
import { subAccountGroupController } from "../controller/subAccountGroup.controller";


export const subAccountRouter = Router();


subAccountRouter.post("/sub-account-group",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), subAccountGroupController.createSubAccountGroup);
subAccountRouter.get("/sub-account-group",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), subAccountGroupController.getSubAccountGroupAllDataInThatCompany);
subAccountRouter.delete("/sub-account-group",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), subAccountGroupController.deletesubAccountGroup);
subAccountRouter.patch("/sub-account-group",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), subAccountGroupController.updatesubAccountGroup);
subAccountRouter.post("/sub-code",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), subAccountGroupController.subGroupCodeGenerator);
subAccountRouter.post("/sub-account-group/search",authMiddleware, requireRole(Role.ADMIN, Role.MASTER), subAccountGroupController.searchsubAccountGroup);

