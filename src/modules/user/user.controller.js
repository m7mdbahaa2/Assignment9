import { Router } from "express";
import { profile } from "./user.service.js";
import { successResponse } from "../../common/utilis/response/success.response.js";
const router = Router();

router.get("/", (req, res, next) => {
  console.log(req.headers); //7la2y el authorization hena shayla el token
  console.log(req.headers.authorization); // da kda el token
  // const result = profile(req.query.id);
  const result = profile(req.headers.authorization); // kda ana bb3t el token
  return successResponse({ res, data: result });
});
export default router;
