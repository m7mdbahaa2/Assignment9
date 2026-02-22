import { Router } from "express";
import { signin, signup } from "./auth.service.js";
import { successResponse } from "../../common/utilis/response/success.response.js";
const router = Router();
router.post("/signup", async (req, res, next) => {
  const result = await signup(req.body);
  return successResponse({ res, data: result });
});

router.post("/login", async (req, res, next) => {
  const result = await signin(req.body);
  return successResponse({ res, data: {result} });
});

export default router;
