import express from "express";
import { createUser, login, Logout } from "../controllers/authController.js";

const authRoute = express.Router();

authRoute.post("/signup", createUser);
authRoute.post("/login", login);
authRoute.get("/logout", Logout);

export default authRoute;
