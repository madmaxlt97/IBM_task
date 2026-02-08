import { Router } from "express";
import { LogCitySelection } from "../controllers/logController";

const router = Router();

router.post("/log", LogCitySelection);

export default router;
