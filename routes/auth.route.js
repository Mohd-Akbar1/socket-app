import express from "express";

import { LoginUser, LogoutUser, RegisterUser } from "../controller/auth.controller.js";

const router = express.Router();

router.get("/signup", RegisterUser)

router.post("/login", LoginUser);
router.post("/logout", LogoutUser);

export default router;