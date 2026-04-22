import { Router } from "express";

import { protectedController } from "../controller/protected.controller";

export const protectedRouter = Router();

protectedRouter.get("/context", protectedController.context);
