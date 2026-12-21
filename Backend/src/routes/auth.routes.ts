import express, { Router } from "express"; 
const authRoutes:Router = express.Router();
import {getMe, login, logout, register, rotateToken} from "../controllers/auth.controller";
import { protect } from "../middlewares/auth.middleware";

authRoutes.post("/login", login);
authRoutes.post("/register", register);
authRoutes.get("/rotate-token", rotateToken);
authRoutes.get("/getme", protect, getMe);
authRoutes.get("/logout",protect, logout);

export default authRoutes;

