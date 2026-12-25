import express from "express";
import {
  createUser,
  getCurrentUser,
  login,
  Logout,
} from "../controllers/authController.js";
import { isAuth } from "../middleware/isAuth.js";

const authRoute = express.Router();

authRoute.post("/signup", createUser);
authRoute.post("/login", login);
authRoute.get("/logout", Logout);
authRoute.get("/getuser", isAuth, getCurrentUser);

export default authRoute;
